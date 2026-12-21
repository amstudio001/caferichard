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
    category: 'pods',
    name: 'Florio POD',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/ChatGPT_Image_Sep_4_2025_01_49_15_PM.png?v=1756979417&width=900',
    profile: 'Powerful & smooth',
    detail: 'Italian tradition · E.S.E. coffee pod',
  },
  {
    category: 'pods',
    name: 'Sumatra Orang Utan POD',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/ChatGPT_Image_Sep_4_2025_01_19_26_PM.png?v=1756977615&width=900',
    profile: 'Gayo Highlands · SCA 84+',
    detail: 'Full-bodied · Dried fruit',
  },
  {
    category: 'pods',
    name: 'Colombia Supremo POD',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_ColombiePod_WhiteBG_Square.png?v=1756934718&width=900',
    profile: 'Rainforest Alliance · SCA 84+',
    detail: 'Smooth & aromatic',
  },
  {
    category: 'pods',
    name: 'Perle Noire POD',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/ChatGPT_Image_Sep_4_2025_02_19_10_AM.png?v=1756938001&width=900',
    profile: 'Rich & harmonious',
    detail: 'Round & balanced · Arabica',
  },
  {
    category: 'pods',
    name: 'Honduras POD',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/ChatGPT_Image_Sep_4_2025_01_25_33_PM.png?v=1756978041&width=900',
    profile: 'Organic · Fairtrade',
    detail: 'Fruity · Mirabelle plum · Sultana',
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
    name: 'Caramel & Tonka',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/shopify_caramel_tonka_square_1024_white.png?v=1765203510&width=900',
    profile: 'Organic black tea',
    detail: 'Caramel · Vanilla · Almond · Tonka',
  },
  {
    category: 'tea',
    name: 'Vert Menthe',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/Menthe_WhiteBG.png?v=1763509169&width=900',
    profile: 'Green tea with mint',
    detail: 'Box of 40 tea bags',
  },
  {
    category: 'tea',
    name: 'Rooibos',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/Rooibos_Epices_WhiteBG.png?v=1756929961&width=900',
    profile: 'Organic rooibos',
    detail: 'Box of 40 tea bags',
  },
  {
    category: 'tea',
    name: 'Rêves Enfantins',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/Reves_Enfantins_WhiteBG.png?v=1756931266&width=900',
    profile: 'Fruit tea',
    detail: 'Box of 40 tea bags',
  },
  {
    category: 'tea',
    name: 'Jasmin',
    image: '/brand/catalog/jasmine.jpg',
    profile: 'Jasmine green tea',
    detail: 'Box of 40 tea bags',
  },
  {
    category: 'tea',
    name: 'Thé Noir',
    image: '/brand/catalog/thenoir.jpg',
    profile: 'Cafés Richard tea',
    detail: 'Black tea',
  },
  {
    category: 'tea',
    name: 'Grand Earl Grey',
    image:
      'https://www.cafesrichardgeorgia.com/cdn/shop/files/Grand_Earl_Grey_WhiteBG.png?v=1763509169&width=900',
    profile: 'Black tea · Bergamot',
    detail: 'Box of 40 tea bags',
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
];
