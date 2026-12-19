export const coffeeSelection = [
  { name: 'Perle Noire', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_PerleNoire_1kg_WhiteBG_Square.png?v=1756933537&width=900', origin: 'Signature blend', roast: 'Balanced · Smooth' },
  { name: 'Rouge Richard', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_Rouge_1kg_WhiteBG_Square.png?v=1756933001&width=900', origin: 'French roast', roast: 'Intense · Aromatic' },
  { name: 'Florio', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/Cafe_Florio_1kg_WhiteBG_Square.png?v=1756933979&width=900', origin: 'Italian style', roast: 'Bold · Chocolate' },
  { name: 'Crema d’Oro', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/crema-doro-1kg_shopify_2048.png?v=1770036951&width=900', origin: 'Arabica & Robusta', roast: 'Full · Velvety' },
  { name: 'Colombia', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_Colombie_500g_WhiteBG_Square.png?v=1756932754&width=900', origin: 'Huila · Colombia', roast: 'Fruity · Smooth' },
  { name: 'Sumatra', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_Sumatra_500g_WhiteBG_Square.png?v=1763509094&width=900', origin: 'Gayo Highlands', roast: 'Full · Spiced' },
] as const;

export type CoffeeSelection = (typeof coffeeSelection)[number];

// Only explicit words in the existing catalogue descriptions are match signals.
export function coffeeMatchSignals(product: CoffeeSelection) {
  const words = `${product.origin} ${product.roast}`.toLocaleLowerCase();
  return {
    taste: words.includes('balanced') ? 'balanced' : words.includes('intense') ? 'strong' : null,
    flavours: ['chocolate', 'fruity', 'spicy', 'nutty', 'floral'].filter((flavour) =>
      words.includes(flavour === 'spicy' ? 'spic' : flavour),
    ),
  };
}
