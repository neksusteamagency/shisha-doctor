// Sample catalogue, imported once from the dashboard (Import sample products). Not used by the shop itself.
const intro = {
  shisha: 'A quality shisha with a smooth, steady pull and a sturdy build.',
  hoses: 'A comfortable hose that is easy to clean and does not hold flavour.',
  bowls: 'A bowl built for even heat and longer sessions.',
  herbal: 'Herbal shisha tobacco with a smooth, full flavour.',
  charcoal: 'Charcoal that lights easily and burns long and clean.',
  accessories: 'A handy accessory for every session.',
  vapes: 'A disposable vape with a smooth draw and a long-lasting battery.',
}

const flavors = ['Double Apple', 'Mint', 'Grape', 'Watermelon', 'Blueberry', 'Peach', 'Lemon Mint', 'Pineapple']

const rows = {
  shisha: [
    ['Classic Steel 60cm', 129, 109, 'Best seller'], ['Glass Vase 45cm', 89], ['Mini Travel Shisha', 55],
    ['Egyptian Style 70cm', 149], ['Gold Edition 65cm', 189, 159], ['Black Matte 55cm', 119],
    ['Crystal Vase 50cm', 99], ['Double Hose Set', 139], ['Compact Steel 40cm', 69],
    ['Carbon Fibre Premium', 169, null, 'New'], ['Modern Geometric 60cm', 129],
  ],
  hoses: [
    ['Silicone Hose, Navy', 24], ['Silicone Hose, Black', 24], ['Silicone Hose, Gold', 26],
    ['Washable Hose, Gold Tip', 34, 29], ['Washable Hose, Silver Tip', 34], ['Leather Wrap Hose', 45],
    ['Short Hose 1m', 18], ['Long Hose 2m', 28], ['LED Hose', 39, null, 'New'], ['Hose Handle Set', 15],
  ],
  bowls: [
    ['Clay Bowl, Phunnel', 18], ['Clay Bowl, Classic', 14], ['Silicone Bowl, Black', 15], ['Silicone Bowl, Navy', 15],
    ['Glazed Ceramic Bowl', 22], ['Vortex Bowl', 20], ['Gold Rim Bowl', 28], ['Lotus Style Head', 25],
    ['Stone Bowl', 24], ['Glass Bowl', 19], ['Bowl Gasket Set', 6],
  ],
  herbal: [
    ...flavors.map(f => [`${f}, large box`, 25]),
    ...flavors.slice(0, 7).map(f => [`${f}, small pack`, 12]),
  ],
  charcoal: [
    ['Coconut Charcoal 1kg', 14], ['Coconut Charcoal 500g', 8], ['Coconut Cubes 1kg', 15], ['Coconut Cubes 500g', 9],
    ['Quick-Light 10pc', 6], ['Quick-Light 20pc', 10], ['Hexagon Charcoal 1kg', 16],
    ...['Mint', 'Rose', 'Vanilla', 'Apple', 'Cherry', 'Lemon', 'Coffee'].map(s => [`Scented Charcoal, ${s}`, 8]),
  ],
  accessories: [
    ['Heavy-Duty Foil, 50 sheets', 5], ['Pre-Cut Foil, 100 sheets', 8], ['Gold Tongs', 12], ['Cleaning Brush Set', 9],
    ['Shisha Tray', 16], ['Ash Tray', 11], ['Carry Case', 49], ['Charcoal Holder', 13],
  ],
  vapes: [
    ...['Blue Razz Ice', 'Mint', 'Watermelon Ice', 'Mango', 'Grape'].map(f => [`${f}, 60K puffs`, 38]),
    ...['Peach Ice', 'Strawberry'].map(f => [`${f}, 12K puffs`, 18]),
  ],
}

export const samples = Object.entries(rows).flatMap(([category, list]) =>
  list.map(([name, price, sale, tag]) => ({ category, name, price, sale: sale ?? null, tag: tag ?? '', desc: intro[category], soldOut: false, images: [] })))
