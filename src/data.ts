import type { Category, Page } from './types';

export const categoryKeys: Category[] = [
  'coffeeBeans',
  'ground',
  'filter',
  'capsules',
  'tea',
  'chocolate',
  'sweets',
  'tableware',
];
export const categoryImages: Record<Category, string> = {
  coffeeBeans:
    'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_PerleNoire_1kg_WhiteBG_Square.png?v=1756933537&width=900',
  ground:
    'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_DK_250g_WhiteBG_Square.png?v=1756933417&width=900',
  filter:
    'https://www.cafesrichardgeorgia.com/cdn/shop/files/rooibos-fruits-rouges-bio-x24-lrdc_shopify_1024.png?v=1770301707&width=900',
  capsules:
    'https://www.cafesrichardgeorgia.com/cdn/shop/files/cafes-richard-intense_capsules_shopify_1024.png?v=1770308797&width=900',
  tea: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/Camomille_WhiteBG.png?v=1756929379&width=900',
  chocolate:
    'https://www.cafesrichardgeorgia.com/cdn/shop/collections/looks-cool-lets-add-parisian-cham.png?v=1756313265&width=900',
  sweets:
    'https://www.cafesrichardgeorgia.com/cdn/shop/collections/MG_5143_018b3add-faef-4189-8439-d0876c7232eb.jpg?v=1756305190&width=900',
  tableware:
    'https://www.cafesrichardgeorgia.com/cdn/shop/collections/426283_boite_capsulenew_intense_nobg.png?v=1764339701&width=900',
};
export const businesses = [
  'cafeRestaurant',
  'hotel',
  'coffeeShop',
  'workplace',
] as const;
export const businessImages: Record<(typeof businesses)[number], string> = {
  cafeRestaurant: '/brand/yerevan-posts/cafe.jpg',
  hotel: '/brand/yerevan-posts/hotel.webp',
  coffeeShop: '/brand/yerevan-posts/window.jpg',
  workplace: 'https://cdn.uc.assets.prezly.com/112a6751-7ab2-4492-a19d-5c0b7d6831fd/-/format/auto/Nescafe%CC%81%20Corner%20%281%29.jpg',
};
export const pages: Page[] = [
  'home',
  'about',
  'armenia',
  'story',
  'international',
  'coffee-academy',
  'coffee',
  'products',
  'find-your-coffee',
  'solutions',
  'contact',
  'commitments',
  'partners',
];
