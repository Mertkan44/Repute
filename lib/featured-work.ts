import type { Lang } from './LanguageContext';

type Translation = Record<Lang, string>;
type WorkResult = { value: Translation; label: Translation };
export type WorkFilm = { id: string; title: Translation; src: string; poster: string; duration: string };
export type WorkProject = {
  id: string; name: string; category: Translation; description: Translation;
  cover: string; coverPosition: string; wide: boolean; films: WorkFilm[];
  results?: WorkResult[];
};

export const workProjects: WorkProject[] = [
  {
    id: 'amasya', name: 'Amasya Et Ürünleri',
    category: { en: 'Food content / Recipe films', fr: 'Contenu culinaire / Films recettes' },
    description: {
      en: 'From a platter to share to a freshly made sandwich. Three short films putting Amasya’s deli range on the table.',
      fr: 'Une assiette à partager, des sandwichs fraîchement préparés. Trois films courts autour de la gamme de charcuterie Amasya.',
    },
    cover: '/work/amasya/cover-selected-v2.webp', coverPosition: '50% 50%', wide: true,
    results: [{ value: { en: '1.5M+', fr: '1,5M+' }, label: { en: 'Reach', fr: 'Portée' } }],
    films: [
      { id: 'DYMptICtWQQ', title: { en: 'Carpaccio, ready to share', fr: 'Le carpaccio à partager' }, src: '/work/amasya/carpaccio.mp4', poster: '/work/amasya/carpaccio.jpg', duration: '0:23' },
      { id: 'DW0v6tmDNBQ', title: { en: 'Two takes on the gourmet sandwich', fr: 'Le sandwich gourmet, deux façons' }, src: '/work/amasya/sandwiches.mp4', poster: '/work/amasya/sandwiches.jpg', duration: '0:38' },
      { id: 'DYCeCCzoSl5', title: { en: 'A little everyday gourmet', fr: 'Une touche gourmet au quotidien' }, src: '/work/amasya/gourmet-sandwich.mp4', poster: '/work/amasya/gourmet-sandwich.jpg', duration: '0:13' },
    ],
  },
  {
    id: 'cosmetics', name: 'Cosmetics',
    category: { en: 'Beauty / Performance Marketing', fr: 'Beauté / Marketing de la performance' },
    description: {
      en: 'A close-up look at the lip and cheek balm, with real application, texture and colour at the centre of the story.',
      fr: 'Le baume lèvres et joues en gros plan : une application réelle, sa texture et sa couleur au cœur du récit.',
    },
    cover: '/work/unique-natural/cover-selected-v2.webp', coverPosition: '50% 40%', wide: false,
    results: [
      { value: { en: '−50%', fr: '−50%' }, label: { en: 'Lower CPC', fr: 'Baisse du CPC' } },
      { value: { en: '+20%', fr: '+20%' }, label: { en: 'Increase in ROI', fr: 'Hausse du ROI' } },
    ],
    films: [
      { id: 'C_vDjxfIOmZ', title: { en: 'Lip & cheek, in real life', fr: 'Lèvres et joues, en vrai' }, src: '/work/unique-natural/lip-and-cheek.mp4', poster: '/work/unique-natural/lip-and-cheek.jpg', duration: '0:44' },
    ],
  },
  {
    id: 'nutbo', name: 'Nutbo',
    category: { en: 'Professional Video Production', fr: 'Production vidéo professionnelle' },
    description: {
      en: 'Professional product and recipe shoots for Nutbo’s sauce range, from dessert close-ups to the finishing pour.',
      fr: 'Tournages professionnels de produits et de recettes pour Nutbo : gros plans gourmands et mise en scène de sa gamme de sauces.',
    },
    cover: '/work/nutbo/cover-ivory-v4.webp', coverPosition: '50% 50%', wide: false,
    films: [
      { id: 'DSDCN7diJQQ', title: { en: 'A sauce for every dessert', fr: 'À chaque dessert sa sauce' }, src: '/work/nutbo/sweet-sauces.mp4', poster: '/work/nutbo/sweet-sauces.jpg', duration: '0:19' },
      { id: 'DSXjuUlgms4', title: { en: 'The finishing touch', fr: 'La touche finale' }, src: '/work/nutbo/finishing-touch.mp4', poster: '/work/nutbo/finishing-touch.jpg', duration: '0:25' },
      { id: 'DXHIDWaDJA0', title: { en: 'A sweeter take on semolina', fr: 'La semoule, version gourmande' }, src: '/work/nutbo/semolina.mp4', poster: '/work/nutbo/semolina.jpg', duration: '0:33' },
    ],
  },
  {
    id: 'zambo', name: 'Zambo',
    category: { en: 'Professional Video Production', fr: 'Production vidéo professionnelle' },
    description: {
      en: 'Professional food and product shoots for Zambo, showcasing its waffle and crêpe sauces through two recipe films.',
      fr: 'Tournages professionnels culinaires et produits pour Zambo, avec deux films recettes mettant en valeur ses sauces pour gaufres et crêpes.',
    },
    cover: '/work/zambo/cover-selected-v2.webp', coverPosition: '70% 50%', wide: true,
    films: [
      { id: 'DSUphjcjTmW', title: { en: 'A colour for every craving', fr: 'Une couleur pour chaque envie' }, src: '/work/zambo/dessert-sauces.mp4', poster: '/work/zambo/dessert-sauces.jpg', duration: '0:28' },
      { id: 'DSIKM0TjUj6', title: { en: 'Waffle, from start to finish', fr: 'La gaufre, de A à Z' }, src: '/work/zambo/waffle.mp4', poster: '/work/zambo/waffle.jpg', duration: '0:28' },
    ],
  },
];
