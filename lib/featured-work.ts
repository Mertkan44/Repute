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
    category: { en: 'UGC PROJECT / RECIPE', fr: 'Projet UGC / Recette' },
    description: {
      en: "For Amasya Et Ürünleri, we created a series of high-production UGC recipes, each one designed to make one simple thing happen: hunger. Layered, crisp, unapologetically indulgent sandwiches, with the brand's gourmet charcuterie right where it belongs, at the center of every bite.\n\nThe internet took a bite back. The videos went viral, and then something even better happened: people started making them at home. Our recipes were recreated and shared by viewers on their own accounts, turning a campaign into a kitchen trend.",
      fr: "Pour Amasya Et Ürünleri, nous avons créé une série de recettes en format UGC à la réalisation soignée. Chaque vidéo devait tout simplement donner faim. Des sandwichs généreux, croustillants, aux multiples étages, avec la charcuterie fine de la marque au cœur de chaque bouchée.\n\nLes internautes ont mordu à pleines dents. Les vidéos sont devenues virales et la suite a été encore meilleure. Les internautes ont refait nos recettes chez eux et partagé leurs créations sur leurs propres comptes. La campagne est devenue une tendance culinaire.",
    },
    cover: '/work/amasya/cover-selected-v2.webp', coverPosition: '50% 50%', wide: true,
    results: [
      { value: { en: '+1.5M', fr: '+1,5 M' }, label: { en: 'Reach', fr: 'Portée' } },
      { value: { en: '7.2%', fr: '7,2 %' }, label: { en: 'Engagement rate', fr: 'Taux d’engagement' } },
    ],
    films: [
      { id: 'DYMptICtWQQ', title: { en: 'Carpaccio, ready to share', fr: 'Le carpaccio à partager' }, src: '/work/amasya/carpaccio.mp4', poster: '/work/amasya/carpaccio.jpg', duration: '0:23' },
      { id: 'DW0v6tmDNBQ', title: { en: 'Two takes on the gourmet sandwich', fr: 'Le sandwich gourmet, deux façons' }, src: '/work/amasya/sandwiches.mp4', poster: '/work/amasya/sandwiches.jpg', duration: '0:38' },
      { id: 'DYCeCCzoSl5', title: { en: 'A little everyday gourmet', fr: 'Une touche gourmet au quotidien' }, src: '/work/amasya/gourmet-sandwich.mp4', poster: '/work/amasya/gourmet-sandwich.jpg', duration: '0:13' },
    ],
  },
  {
    id: 'cosmetics', name: 'Cosmetics',
    category: { en: 'Beauty UGC / Performance Marketing', fr: 'UGC beauté / Marketing à la performance' },
    description: {
      en: "Getting attention is the easy part. Turning it into sales is where the real work begins. We produced a series of UGC creatives for Meta ads and performance campaigns. Each one was built to catch the eye in a crowded feed, let the product shine, and turn a moment of curiosity into a purchase.",
      fr: "Attirer l’attention, c’est facile. La transformer en ventes, c’est là que le vrai travail commence. Nous avons produit une série de contenus UGC pour des publicités Meta et des campagnes à la performance. Chaque création a été pensée pour capter le regard dans un fil d’actualité chargé, mettre le produit en valeur et transformer un instant de curiosité en achat.",
    },
    cover: '/work/unique-natural/cover-selected-v2.webp', coverPosition: '50% 40%', wide: false,
    results: [
      { value: { en: '−58%', fr: '−58 %' }, label: { en: 'Lower CPC', fr: 'Baisse du CPC' } },
      { value: { en: '+24%', fr: '+24 %' }, label: { en: 'Increase in ROI', fr: 'Hausse du ROI' } },
    ],
    films: [
      { id: 'C_vDjxfIOmZ', title: { en: 'Lip & cheek, in real life', fr: 'Lèvres et joues, en vrai' }, src: '/work/unique-natural/lip-and-cheek.mp4', poster: '/work/unique-natural/lip-and-cheek.jpg', duration: '0:44' },
    ],
  },
  {
    id: 'nutbo', name: 'Nutbo',
    category: { en: 'Video Production', fr: 'Production vidéo' },
    description: {
      en: "We produced a series of professional videos that put the sauces center stage: the glossy pour, the rich drizzle, the way each one turns a simple dessert into something special. Every shot was designed to capture three things: the flavor you can almost taste through the screen, the texture you want to reach out and touch, and the variety that offers something for every sweet tooth.",
      fr: "Nous avons réalisé une série de vidéos professionnelles où les sauces tiennent le premier rôle. On y voit la brillance de la sauce qui coule, l’onctuosité d’un filet de nappage et la façon dont chacune transforme un dessert tout simple en une création unique. Chaque plan donne à voir la saveur que l’on devine presque à travers l’écran, la texture que l’on a envie de toucher et la variété des sauces qui fait le bonheur de tous les gourmands.",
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
    category: { en: 'Video Production', fr: 'Production vidéo' },
    description: {
      en: "We produced commercial videos for Zambo's dessert sauces, from the retail range to the 10 kg tins made for professional kitchens and businesses. Our aim was to translate the brand's standards into visuals: precise lighting, clean compositions and a polished finish that tell viewers they are looking at a product made by professionals, for professionals. The videos proved especially powerful on the B2B side, bringing the brand a wave of new business customers.",
      fr: "Nous avons réalisé des films publicitaires pour les sauces dessert de Zambo, de la gamme grand public aux bidons de 10 kg destinés aux cuisines professionnelles et aux entreprises. Pour traduire en images les exigences de la marque, nous avons soigné la lumière, épuré les compositions et peaufiné chaque détail. Le résultat montre un produit conçu par des professionnels pour des professionnels. Les vidéos ont été particulièrement efficaces en B2B et ont attiré de nombreux nouveaux clients professionnels.",
    },
    cover: '/work/zambo/cover-selected-v2.webp', coverPosition: '70% 50%', wide: true,
    films: [
      { id: 'DSUphjcjTmW', title: { en: 'A colour for every craving', fr: 'Une couleur pour chaque envie' }, src: '/work/zambo/dessert-sauces.mp4', poster: '/work/zambo/dessert-sauces.jpg', duration: '0:28' },
      { id: 'DSIKM0TjUj6', title: { en: 'Waffle, from start to finish', fr: 'La gaufre, de A à Z' }, src: '/work/zambo/waffle.mp4', poster: '/work/zambo/waffle.jpg', duration: '0:28' },
    ],
  },
];
