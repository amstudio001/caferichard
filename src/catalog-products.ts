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
    name: 'Solela',
    image: '/brand/catalog/solela.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'coffeeBeans',
    name: 'Réserve',
    image: '/brand/catalog/reserve.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'coffeeBeans',
    name: 'Classique',
    image: '/brand/catalog/clasique2.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Coffee beans',
  },
  {
    category: 'filter',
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
    category: 'ground',
    name: 'Hazelnut Moka',
    image: '/brand/catalog/hazelnutmoka.jpg',
    profile: 'Cafés Richard coffee',
    detail: 'Ground coffee',
  },
  {
    category: 'capsules',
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
    category: 'ground',
    name: 'Mexico Altura',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-12/mexique-altura.png.webp?h=23c67ca6&itok=g4EywYll',
    profile: 'Chiapas · Organic',
    detail: 'Honey · Delicate · Slightly tangy',
  },
  {
    category: 'ground',
    name: 'Sumatra Orang Utan',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-11/sumatra.png.webp?h=23c67ca6&itok=PNKpv_wF',
    profile: 'Gayo Highlands · Ateng',
    detail: 'Full-bodied · Dried fruit',
  },
  {
    category: 'ground',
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
    category: 'filter',
    name: 'Plantation Filter Coffee',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/cafe_bio%20equit_plantations.png.webp?h=a15471a7&itok=Q9Lm_wPS',
    profile: '80% Arabica · Organic · Fairtrade',
    detail: '48 pre-filled filters · 75 g coffee',
  },
  {
    category: 'filter',
    name: 'Select Filter Coffee',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/PR%C3%89-DOS%C3%89S%20Select.png.webp?h=060fccfc&itok=Oj0YZqdO',
    profile: '70% Arabica',
    detail: '48 pre-filled filters · 75 g coffee',
  },
  {
    category: 'filter',
    name: 'Tradition Filter Coffee',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/PR%C3%89-DOS%C3%89S%20Tradition.png.webp?h=060fccfc&itok=CVCJM5pc',
    profile: '50% Arabica',
    detail: '48 pre-filled filters · 75 g coffee',
  },
  {
    category: 'capsules',
    name: 'Espresso N°1',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/cafes-richard-equilibre_capsules_shopify_1024.png?v=1770313760&width=900',
    profile: 'Round & balanced',
    detail: 'Arabica with a hint of Robusta · Box of 24',
  },
  {
    category: 'capsules',
    name: 'Espresso Intense N°3',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/cafes-richard-intense_capsules_shopify_1024.png?v=1770308797&width=900',
    profile: 'Strength · Richness',
    detail: 'High-altitude coffees · Box of 24',
  },
  {
    category: 'capsules',
    name: 'Espresso Velouté N°8',
    image: '/brand/catalog/veloute.jpg',
    profile: 'Rainforest Alliance certified',
    detail: 'Arabica · Balanced · Slightly tangy',
  },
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
    category: 'chocolate',
    name: 'Chocolate Ground Dark Van Houten',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2026-09/ground-dark-chocolate_0.png.webp?h=0616addd&itok=8hBY-6Ui',
    profile: 'Fairtrade · 64% cocoa',
    detail: 'Rich aroma · Roasted cocoa notes',
  },
  {
    category: 'sweets',
    name: 'Richard Chocolate Square',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-12/vignette-produit.png.webp?h=23c67ca6&itok=Iy4tJ78G',
    profile: '70% cocoa',
    detail: 'Dark chocolate · Organic & Fairtrade version available',
  },
  {
    category: 'sweets',
    name: 'Pearls Trio',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-08/Perles%20Assorties.png.webp?h=060fccfc&itok=T92AJsC5',
    profile: 'Light & crispy',
    detail: 'Chocolate-coated cereal · White chocolate · Caramel',
  },
  {
    category: 'sweets',
    name: 'Mini Marshmallow Bear',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/237x327/public/2025-07/MINI-OURSON%20%282%29.png.webp?h=060fccfc&itok=4Nj66SZr',
    profile: 'Sweet & gooey',
    detail: 'Soft marshmallow coated in milk chocolate',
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
  {
    category: 'tableware',
    name: 'Cafés Richard Coffee Cups',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/704x528/public/2025-07/Tasse%20expresso%20taupe%20souc%20jaune_Carmen.jpg.webp?h=021347c1&itok=0xh_o7ou',
    profile: 'Zinc · Florio · Barista · Slim',
    detail: 'Espresso · Double espresso · Cappuccino',
  },
  {
    category: 'tableware',
    name: 'Glassware Collection',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/528x704/public/2025-08/Verre%20cocktail_Matcha%20latte.jpg.webp?h=a79f4e11&itok=hw01Unl0',
    profile: 'Coffee · Tea · Cocktail glasses',
    detail: 'Designed for hot and iced drinks',
  },
  {
    category: 'tableware',
    name: 'Take-away Cups',
    image:
      'https://www.cafesrichard.fr/sites/default/files/styles/528x704/public/2025-10/Cafeaemporter.png.webp?h=caf8773d&itok=-halRMeJ',
    profile: 'Hot & cold drinks',
    detail: 'Recyclable cardboard cups · Three sizes',
  },
  ...(['IMG_7863', 'IMG_7864', 'IMG_7865', 'IMG_7866', 'IMG_7867', 'IMG_7868', 'IMG_7870'] as const).map((file, index) => ({
    category: 'tableware' as const,
    name: `Cafés Richard Tableware ${index + 1}`,
    image: `/brand/catalog/tableware/${file}.jpg`,
    profile: 'Cups & tableware',
    detail: 'Cafés Richard collection · Cups and serving pieces',
  })),
];
