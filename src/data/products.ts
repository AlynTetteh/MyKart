export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  unit: string;
  badge?: string;
  color: string;
};

export const products: Product[] = [
  {
    id: 'p-apple',
    name: 'Gala Apples',
    brand: 'Orchard Select',
    category: 'Produce',
    price: 4.99,
    unit: '3 lb bag',
    badge: 'Best value',
    color: 'from-rose-500 to-orange-400',
  },
  {
    id: 'p-banana',
    name: 'Bananas',
    brand: 'Everyday Fresh',
    category: 'Produce',
    price: 0.69,
    unit: 'per lb',
    color: 'from-amber-400 to-yellow-300',
  },
  {
    id: 'p-avocado',
    name: 'Avocados',
    brand: 'Green Gold',
    category: 'Produce',
    price: 1.49,
    unit: 'each',
    badge: 'Ripe today',
    color: 'from-emerald-600 to-lime-400',
  },
  {
    id: 'p-milk',
    name: 'Whole Milk',
    brand: 'Dairy Day',
    category: 'Dairy & Eggs',
    price: 4.39,
    unit: '1 gal',
    color: 'from-sky-600 to-cyan-400',
  },
  {
    id: 'p-eggs',
    name: 'Large Eggs',
    brand: 'Farmhouse',
    category: 'Dairy & Eggs',
    price: 3.79,
    unit: '12 ct',
    badge: 'Cage-free',
    color: 'from-indigo-500 to-slate-300',
  },
  {
    id: 'p-yogurt',
    name: 'Greek Yogurt',
    brand: 'Cultured Co.',
    category: 'Dairy & Eggs',
    price: 1.29,
    unit: '5.3 oz',
    color: 'from-fuchsia-500 to-pink-300',
  },
  {
    id: 'p-bread',
    name: 'Sourdough Bread',
    brand: 'Baker Street',
    category: 'Bakery',
    price: 5.49,
    unit: '1 loaf',
    badge: 'Artisan',
    color: 'from-orange-500 to-amber-300',
  },
  {
    id: 'p-chips',
    name: 'Sea Salt Potato Chips',
    brand: 'Crunch Club',
    category: 'Snacks',
    price: 3.99,
    unit: '8 oz',
    color: 'from-teal-600 to-emerald-300',
  },
  {
    id: 'p-coffee',
    name: 'Medium Roast Coffee',
    brand: 'Morning Mile',
    category: 'Beverages',
    price: 11.99,
    unit: '12 oz',
    badge: 'Top rated',
    color: 'from-stone-700 to-amber-500',
  },
  {
    id: 'p-soda',
    name: 'Sparkling Water',
    brand: 'Bubbly Bay',
    category: 'Beverages',
    price: 5.99,
    unit: '12 pk',
    color: 'from-sky-500 to-blue-300',
  },
  {
    id: 'p-pasta',
    name: 'Spaghetti',
    brand: 'Pasta House',
    category: 'Pantry',
    price: 1.79,
    unit: '1 lb',
    color: 'from-yellow-500 to-orange-300',
  },
  {
    id: 'p-sauce',
    name: 'Marinara Sauce',
    brand: 'Nonna’s',
    category: 'Pantry',
    price: 3.49,
    unit: '24 oz',
    badge: 'No added sugar',
    color: 'from-red-600 to-rose-400',
  },
];
