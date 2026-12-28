import type { Category } from './types';
import { coffeeSelection } from './coffee-products';

export type CatalogProduct = {
  category: Category;
  name: string;
  image: string;
  profile: string;
  detail?: string;
};

// Product references and descriptions are taken from Cafés Richard's published catalogues.
// Regional price and stock information is intentionally omitted.
export const catalogProducts: CatalogProduct[] = [
  ...coffeeSelection.map((coffee) => ({
    category: 'coffeeBeans' as const,
    name: coffee.name,
    image: coffee.image,
    profile: coffee.origin,
    detail: coffee.roast,
  })),
  {
    category: 'coffeeBeans',
    name: 'Réserve',
    image: '/brand/catalog/reserve.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'capsules',
    name: 'Classique',
    image: '/brand/catalog/clasique2.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'ground',
    name: 'DK Richard',
    image: '/brand/catalog/dk.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Filter coffee',
  },
  {
    category: 'coffeeBeans',
    name: 'Select',
    image: '/brand/catalog/select3.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'ground',
    name: 'Moka Noisette',
    image: '/brand/catalog/mokanoisette.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Ground coffee',
  },
  {
    category: 'pods',
    name: 'Espresso Décaféiné',
    image: '/brand/catalog/decafeine2.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Decaffeinated espresso',
  },
  {
    category: 'ground',
    name: 'Ethiopian Moka',
    image: '/brand/catalog/moka2.jpg',
    profile: 'Yirgacheffe · Heirloom',
    detail: 'Delicate · Floral · Spicy',
  },
  {
    category: 'coffeeBeans',
    name: 'Mexico Altura',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-12/mexique-altura.png.webp?h=23c67ca6&itok=g4EywYll',
    profile: 'Chiapas · Organic',
    detail: 'Honey · Delicate · Slightly tangy',
  },
  {
    category: 'coffeeBeans',
    name: 'Sumatra Orang Utan',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-11/sumatra.png.webp?h=23c67ca6&itok=PNKpv_wF',
    profile: 'Gayo Highlands · Ateng',
    detail: 'Full-bodied · Dried fruit',
  },
  {
    category: 'coffeeBeans',
    name: 'Rouge Richard · Ground',
    image: '/brand/catalog/rouge.jpg',
    profile: 'Ground coffee · 250 g',
    detail: 'Balanced & aromatic',
  },
  {
    category: 'filter',
    name: 'Royal Filter Coffee',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/cafe-royal.png.webp?h=318c3015&itok=StJp90y6',
    profile: '100% Arabica',
    detail: '48 pre-filled filters · 75 g coffee',
  },
  {
    category: 'capsules',
    name: 'Espresso Velouté N°8',
    image: '/brand/catalog/veloute.jpg',
    profile: 'Rainforest Alliance certified',
    detail: 'Arabica · Balanced · Slightly tangy',
  },
  ...(['capsule1', 'capsule3', 'capsule6', 'capsule8'] as const).map((name) => ({
    category: 'capsules' as const,
    name: `Capsule ${name.replace('capsule', '')}`,
    image: `/brand/yerevan-posts/${name}.webp`,
    profile: 'Cafés Richard capsules',
    detail: 'Coffee capsules',
  })),
  {
    category: 'tea',
    name: 'Thé vert et maté - Détox',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/Th%C3%A9%20Th%C3%A9%20Vert%20et%20Mat%C3%A9%20La%20Route%20Des%20Comptoirs.png.webp?h=060fccfc&itok=kbBZS7bc',
    profile: 'Thé vert · Maté · Bio',
    detail: 'Gingembre · Écorces de citron',
  },
  {
    category: 'tea',
    name: 'Thé vert Jasmin',
    image: '/brand/catalog/jasmine.jpg',
    profile: 'Thé vert de Chine · Bio',
    detail: 'Jasmin Bio',
  },
  {
    category: 'tea',
    name: 'Thé vert Vitalité',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/Th%C3%A9%20Th%C3%A9%20Vert%20Vitalit%C3%A9%20La%20Route%20Des%20Comptoirs.png.webp?h=060fccfc&itok=Djcv9lIV',
    profile: 'Thé vert · Bio',
    detail: 'Ortie · Maté · Spiruline',
  },
  {
    category: 'tea',
    name: 'Thé noir Darjeeling IGP',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/the_noir_darjeeling_LRDC.png.webp?h=f02b0fd3&itok=xAGKQ8lK',
    profile: 'Thé noir · Bio',
    detail: 'Darjeeling · Indication géographique protégée',
  },
  {
    category: 'tea',
    name: 'Thé noir Fruits Rouges',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/the_noir_fruits_rouges_LRDC.png.webp?h=f02b0fd3&itok=lXHlQZvd',
    profile: 'Thé noir · Bio',
    detail: 'Fruits rouges',
  },
  {
    category: 'tea',
    name: 'Thé noir Chaï',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/the_noir_chai_LRDC.png.webp?h=f0d95172&itok=In-WQ3mD',
    profile: 'Thé noir · Bio',
    detail: 'Épices · Curcuma · Chaï',
  },
  {
    category: 'tea',
    name: 'Thé vert Sencha',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/the_vert_sencha_LRDC.png.webp?h=f02b0fd3&itok=HVhjaAjb',
    profile: 'Thé vert de Chine · Bio',
    detail: 'Notes végétales',
  },
  {
    category: 'tea',
    name: 'Thé vert Citron - Citron vert',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/the_vert_citron_LRDC.png.webp?h=f02b0fd3&itok=q-oYUGQk',
    profile: 'Thé vert · Bio',
    detail: 'Citron · Citron vert',
  },
  {
    category: 'tea',
    name: 'Infusion Camomille',
    image: '/brand/editorial/tea-selection.jpg',
    profile: 'Camomille Bio',
    detail: 'Infusion douce',
  },
  {
    category: 'tea',
    name: 'Tisane Jardin Clos - Défenses Naturelles',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-08/Tisane%20D%C3%A9fenses%20Naturelles%20Bio%20La%20Route%20des%20Comptoirs.png.webp?h=060fccfc&itok=3g7Sk5GG',
    profile: 'Tisane Bio',
    detail: 'Gingembre · Thym · Cardamome',
  },
  {
    category: 'tea',
    name: 'Thé blanc Rose Litchi',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/LRDC_the_blanc_litchi.png.webp?h=f0d95172&itok=dyah1pyO',
    profile: 'Thé blanc · Bio',
    detail: 'Rose · Litchi · Framboise',
  },
  {
    category: 'tea',
    name: 'Thé noir Grand Earl Grey',
    image: '/brand/editorial/tea-boxes.jpg',
    profile: 'Thé noir · Bio',
    detail: 'Bergamote',
  },
  {
    category: 'tea',
    name: 'Matcha Latte Bio',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/460x460/public/2025-11/Matcha%20Latte.jpg.webp?h=c35ab9d9&itok=a3Ksm_tx',
    profile: 'Préparation pour Matcha Latte · Bio',
    detail: 'Matcha japonais et chinois · Environ 50 boissons',
  },
  {
    category: 'tea',
    name: 'Rooïbos aux épices',
    image: 'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-10/rooibos_epices_LRDC.png.webp?h=f02b0fd3&itok=GfULkslD',
    profile: 'Rooïbos · Bio',
    detail: 'Agrumes · Épices',
  },
  {
    category: 'chocolate',
    name: 'Gourmet Richard Chocolate',
    image: '/brand/catalog/chocolatgourmad.jpg',
    profile: '34% cocoa',
    detail: 'Creamy chocolate drink · 1 kg bag',
  },
  {
    category: 'chocolate',
    name: 'Chocolate Powder Richard',
    image: '/brand/catalog/chocolatepowder.jpg',
    profile: '40% cocoa',
    detail: 'Hot chocolate powder · 1 kg',
  },
  {
    category: 'sweets',
    name: 'Mini Brownie',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-09/PETIT%20BROWNIE_2.png.webp?h=060fccfc&itok=AYStv7g-',
    profile: 'Soft & generous',
    detail: 'Chocolate · Smooth, melt-in-the-mouth texture',
  },
  {
    category: 'sweets',
    name: 'Shortbread Duo',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2026-03/sables-duo-choco-et-nature.png.webp?h=23c67ca6&itok=9mrNsEw2',
    profile: 'Gourmet & generous',
    detail: 'Butter shortbread · Plain & cocoa',
  },
  {
    category: 'sweets',
    name: 'Mini Madeleine',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-12/madeleine.png.webp?h=23c67ca6&itok=s7VIeOi6',
    profile: 'Sweet & indulgent',
    detail: 'Traditional French recipe',
  },
  ...(['IMG_7863', 'IMG_7864', 'IMG_7865', 'IMG_7866', 'IMG_7867', 'IMG_7868', 'IMG_7870'] as const).map((file, index) => ({
    category: 'tableware' as const,
    name: `Cafés Richard Tableware ${index + 1}`,
    image: `/brand/catalog/tableware/${file}.jpg`,
    profile: 'Cups & tableware',
    detail: 'Cafés Richard collection · Cups and serving pieces',
  })),
];
