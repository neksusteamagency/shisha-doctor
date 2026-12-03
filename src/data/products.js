// Placeholder catalogue. Replace names/prices, and add `image: '/products/xyz.jpg'` (files in /public/products) to show photos.
export const categories = [
  { id: 'shisha', name: 'Shisha', note: 'Complete sets and stems' },
  { id: 'hoses', name: 'Hoses', note: 'Silicone and washable' },
  { id: 'bowls', name: 'Bowls & heads', note: 'Clay, silicone, phunnel' },
  { id: 'tobacco', name: 'Tobacco', note: 'Flavours by the pack' },
  { id: 'charcoal', name: 'Charcoal', note: 'Coconut and quick-light' },
  { id: 'accessories', name: 'Foil & accessories', note: 'Foil, tongs, brushes, trays' },
]

const base = [
  { id: 1, desc: 'Stainless steel stem with a sturdy base and a smooth, steady pull. A solid first shisha or an easy upgrade.', name: 'Classic Steel Shisha 60cm', category: 'shisha', price: 129, tag: 'Best seller' },
  { id: 2, desc: 'Compact glass vase with a clean look. Easy to rinse and fits most standard hoses and bowls.', name: 'Glass Vase Shisha 45cm', category: 'shisha', price: 89 },
  { id: 3, desc: 'Soft silicone hose in navy. No lingering taste and wipes clean in seconds.', name: 'Silicone Hose, Navy', category: 'hoses', price: 24 },
  { id: 4, desc: 'Washable hose with a gold mouth tip. Rinse it under the tap and it is ready for the next session.', name: 'Washable Hose, Gold Tip', category: 'hoses', price: 34, tag: 'New' },
  { id: 5, desc: 'Traditional clay bowl with a phunnel design for even heat and longer sessions.', name: 'Clay Bowl, Phunnel', category: 'bowls', price: 18 },
  { id: 6, desc: 'Heat-resistant silicone bowl that is hard to break and simple to clean.', name: 'Silicone Bowl, Black', category: 'bowls', price: 15 },
  { id: 7, desc: 'Classic double apple flavour in a 250g pack. Smooth, sweet and a good all-rounder.', name: 'Double Apple, 250g', category: 'tobacco', price: 22 },
  { id: 8, desc: 'Cool mint with a sharp lemon edge in a 250g pack. Light and refreshing.', name: 'Mint & Lemon, 250g', category: 'tobacco', price: 22, tag: 'Popular' },
  { id: 9, desc: 'Natural coconut charcoal that burns long and clean with very little ash.', name: 'Coconut Charcoal, 1kg', category: 'charcoal', price: 14 },
  { id: 10, desc: 'Quick-light charcoal discs. Ready in under a minute, ideal for a fast start.', name: 'Quick-Light Charcoal, 10pc', category: 'charcoal', price: 6 },
  { id: 11, desc: 'Heavy-duty foil sheets, pre-cut for bowls. Holds heat evenly.', name: 'Heavy-Duty Foil, 50 sheets', category: 'accessories', price: 5 },
  { id: 12, desc: 'Gold-finish tongs and a cleaning brush in one set. Handy for every session.', name: 'Gold Tongs & Brush Set', category: 'accessories', price: 19 },
]

// Each product falls back to its category picture. To use your own photo, set image: '/products/your-file.jpg' on that product above.
export const products = base.map(p => ({ ...p, image: p.image ?? `/products/${p.category}.svg` }))
