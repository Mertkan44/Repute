import { expect, test } from '@playwright/test'
import { parseEnquiry } from '../lib/enquiry'

const domain = 'https://repute-bice.vercel.app'
const slugs = ['amasya', 'cosmetics', 'nutbo', 'zambo']
const example = { name: 'QA Sample', email: 'example@example.com', phone: '+1 202 555 0100', service: 'social', lang: 'en' }

test('only valid enquiries with approved fields are accepted', async ({ request }) => {
  expect(parseEnquiry({ ...example, extra: 'omitted' })).toEqual({ ...example, message: '', company: '' })
  for (const field of [{ name: '  ' }, { email: 'bad' }, { phone: '1' }, { message: 'a'.repeat(3001) }, { service: 'fake' }, { website: 'junk' }]) {
    expect(parseEnquiry({ ...example, ...field })).toBeNull()
  }
  expect((await request.post('/api/enquiries', { data: {} })).status()).toBe(400)
  expect((await request.get('/api/enquiries')).status()).toBe(405)
})

test('robots, sitemap, localized HTML, canonical, project content', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: ' + domain + '/sitemap.xml')
  const xml = await (await request.get('/sitemap.xml')).text()
  expect(xml.match(/<loc>/g)).toHaveLength(10)
  for (const prefix of ['', '/fr']) {
    for (const id of ['', ...slugs]) {
      const path = (prefix + (id ? '/work/' + id : '')) || '/'
      expect(xml).toContain('<loc>' + domain + path + '</loc>')
      const response = await request.get(path)
      expect(response.status()).toBe(200)
      const html = (await response.text()).split('</body>')[0]
      expect(html).toContain('<html lang="' + (prefix ? 'fr' : 'en') + '"')
      expect(html).toContain('rel="canonical" href="' + domain + (path === '/' ? '' : path) + '"')
      expect(html).toMatch(/hreflang="fr"/i)
      expect(html).toContain('application/ld+json')
      if (id) {
        expect(html).toContain(prefix ? 'À propos du projet' : 'About the project')
        expect(html).toContain('<video')
      }
    }
  }
})

test('language persists, case study links work, mobile menu closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('link', { name: 'FR', exact: true }).click()
  await expect(page).toHaveURL(/\/fr$/)
  await page.reload()
  await expect(page).toHaveTitle(/Agence/)
  await expect(page.locator('#home canvas')).toHaveCount(0)
  const menu = page.getByRole('button', { name: 'Basculer le menu' })
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.locator('.hero-work').click()
  await page.goto('/fr/work/amasya')
  await expect(page).toHaveURL(/\/fr\/work\/amasya$/)
  await expect(page.locator('video')).toHaveCount(3)
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/work\/amasya$/)
  await expect(page.getByText(/The internet took a bite back/)).toBeVisible()
})

for (const { path, width, chooseFilm } of [
  { path: '/', width: 1440, chooseFilm: 'Choose a film' },
  { path: '/fr', width: 320, chooseFilm: 'Choisir un film' },
]) {
  test('all cards open their video gallery at ' + width + ' px', async ({ page }) => {
    await page.setViewportSize({ width, height: 720 })
    await page.goto(path)
    const buttons = page.locator('#featured-work button[aria-haspopup="dialog"]')
    await expect(buttons).toHaveCount(4)
    for (let i = 0; i < 4; i++) {
      const trigger = buttons.nth(i)
      await trigger.click()
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      await expect(page).toHaveURL(new RegExp(path + '$'))
      const player = dialog.locator('video')
      await expect(player).toHaveCount(1)
      await expect(player).toHaveAttribute('src', /\.mp4$/)
      const choices = dialog.getByRole('group', { name: chooseFilm }).getByRole('button')
      const count = [3, 1, 3, 2][i]
      await expect(choices).toHaveCount(count === 1 ? 0 : count)
      for (let j = 0; j < await choices.count(); j++) {
        const choice = choices.nth(j)
        await expect(choice).toBeInViewport({ ratio: 1 })
        if (!j) continue
        const previous = await player.getAttribute('src')
        await choice.click()
        await expect(choice).toHaveAttribute('aria-pressed', 'true')
        await expect(player).not.toHaveAttribute('src', previous!)
      }
      await page.keyboard.press('Escape')
      await expect(dialog).toHaveCount(0)
      await expect(trigger).toBeFocused()
    }
  })

}

test('enquiry retains input on failure and clears it only after confirmation', async ({ page }) => {
  let attempts = 0
  const ids: string[] = []
  await page.route('**/api/enquiries', async route => {
    ids.push(route.request().postDataJSON().requestId)
    const ok = ++attempts > 1
    await route.fulfill({ status: ok ? 201 : 503, json: { ok } })
  })
  await page.goto('/')
  await page.locator('#services a[href="#quote"]').click()
  for (const field of ['name', 'phone', 'email'] as const) await page.locator('#quote-' + field).fill(example[field])
  await page.locator('#quote-service').selectOption('social')
  const button = page.locator('form button[type="submit"]')
  await button.click()
  await expect(page.getByRole('status')).toContainText('couldn’t confirm')
  await expect(page.locator('#quote-name')).toHaveValue(example.name)
  await button.click()
  await expect(page.getByRole('status')).toContainText('received')
  await expect(page.locator('#quote-name')).toHaveValue('')
  expect(ids[0]).toBeTruthy()
  expect(ids[1]).toBe(ids[0])
})


test('same-origin view events work and client events cannot claim a saved lead', async ({ request, baseURL }) => {
  const headers = { origin: new URL(baseURL!).origin }
  const data = { event: 'project_view', lang: 'fr', project: 'amasya' }
  expect((await request.post('/api/events', { headers, data })).status()).toBe(204)
  expect((await request.post('/api/events', { headers, data: { ...data, event: 'enquiry_saved' } })).status()).toBe(400)
  expect((await request.post('/api/events', { headers: { origin: 'https://example.invalid' }, data })).status()).toBe(400)
})
