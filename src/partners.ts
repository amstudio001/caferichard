export const partnerGroups = [
  {
    key: 'hospitality',
    names: [
      'Gusto',
      "L'Orange Azur",
      'FoodPark by Downtown',
      'Zanzibar',
      'B•Fly Garden Rooftop',
      'Bari Louys Cafe',
      'Republica Hotel Yerevan',
      'De Angelo Cafe',
      'Claude Monet Restaurant',
      'Moscafe',
      'Beer Garden',
      'KAMI Music Club',
      'Yans Music Hall & Restaurant',
      'Oregano Shawarma & Burger',
      'Rouge',
      'Syrovarnya Restaurant',
    ],
  },
  {
    key: 'business',
    names: ['Ucom', 'IDBank', 'Grant Thornton Armenia', 'Mega Food LLC'],
  },
] as const;

export const partnerNames = partnerGroups.flatMap((group) => group.names);
