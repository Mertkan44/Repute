import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'RÉPUTÉ — Social media, strategy and content.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const wordmark = await readFile(join(process.cwd(), 'public/images/logo-repute-white.png'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 48,
          background: '#09090b', padding: 100,
        }}
      >
        {/* ImageResponse needs a native image element to render the original wordmark. */}
        <img
          src={`data:image/png;base64,${wordmark.toString('base64')}`}
          alt=""
          width={840}
          height={194}
          style={{ objectFit: 'contain' }}
        />
        <div style={{ display: 'flex', color: '#a4a1ac', fontSize: 22, letterSpacing: 5 }}>
          SOCIAL MEDIA · STRATEGY · CONTENT
        </div>
      </div>
    ),
    size,
  );
}
