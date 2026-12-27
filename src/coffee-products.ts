type CoffeeTaste = 'balanced' | 'strong';
type CoffeeFlavour = 'chocolate' | 'fruity' | 'spicy';
export type CoffeeSelection = {
  name: string;
  image: string;
  origin: string;
  roast: string;
  taste?: CoffeeTaste;
  flavours: readonly CoffeeFlavour[];
};

export const coffeeSelection: readonly CoffeeSelection[] = [
  { name: 'Perle Noire', image: '/brand/catalog/perlenoire2.jpg', origin: 'Signature blend', roast: 'Balanced · Gingerbread · Fruity', taste: 'balanced', flavours: ['fruity', 'spicy'] },
  { name: 'Rouge Richard', image: '/brand/catalog/rouge4.jpg', origin: 'French roast · Espresso', roast: 'Balanced · Aromatic · Long finish', taste: 'balanced', flavours: [] },
  { name: 'Florio', image: '/brand/catalog/florio4.jpg', origin: 'Italian-style espresso', roast: 'Powerful · Smooth · Chocolate · Toasted', taste: 'strong', flavours: ['chocolate'] },
  { name: 'Crema d’Oro', image: '/brand/catalog/cremadoro.jpg', origin: 'Arabica & Robusta · Italian-style espresso', roast: 'Full-bodied · Smooth', taste: 'strong', flavours: [] },
  { name: 'Colombia Supremo', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_Colombie_500g_WhiteBG_Square.png?v=1756932754&width=900', origin: 'Huila · Colombia', roast: 'Apricot · Milk chocolate', flavours: ['fruity', 'chocolate'] },
  { name: 'Sumatra Orang Utan', image: 'https://www.cafesrichardgeorgia.com/cdn/shop/files/CafesRichard_Sumatra_500g_WhiteBG_Square.png?v=1763509094&width=900', origin: 'Gayo Highlands', roast: 'Full-bodied · Dried fruit', taste: 'strong', flavours: ['fruity'] },
] as const;
