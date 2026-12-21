export const coffeeSelection = [
  { name: 'Perle Noire', image: '/brand/catalog/perlenoire2.jpg', origin: 'Signature blend', roast: 'Balanced · Smooth' },
  { name: 'Rouge Richard', image: '/brand/catalog/rouge4.jpg', origin: 'French roast', roast: 'Intense · Aromatic' },
  { name: 'Florio', image: '/brand/catalog/florio4.jpg', origin: 'Italian style', roast: 'Bold · Chocolate' },
  { name: 'Crema d’Oro', image: '/brand/catalog/cremadoro.jpg', origin: 'Arabica & Robusta', roast: 'Full · Velvety' },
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
