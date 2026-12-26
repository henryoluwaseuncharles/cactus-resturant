// Sample homepage cards awaiting restaurant approval. Add `price: 12000` (naira)
// only once management has approved an item and its price.
export const CATEGORIES = [
  { id: 'meals', label: 'Meals' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'bakery', label: 'Bakery & Pastries' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'kids', label: 'Kids' },
];

// These four labels come from the supplied design mockup. The photographs are
// illustrative concept crops from that mockup, not verified Cactus menu items.
export const SAMPLE_CARDS = [
  { id: 'grilled-chicken', name: 'Grilled Chicken', category: 'meals', image: 'grilled-chicken' },
  { id: 'jollof-rice', name: 'Jollof Rice', category: 'meals', image: 'jollof-rice' },
  { id: 'chocolate-cake', name: 'Chocolate Cake', category: 'desserts', image: 'chocolate-cake' },
  { id: 'fresh-pastries', name: 'Fresh Pastries', category: 'bakery', image: 'fresh-pastries' },
];

export const MENU = SAMPLE_CARDS; // Backwards-compatible alias.

// Publicly listed dishes and prices (third-party menu listings; awaiting
// confirmation by Cactus Restaurant). No prices are invented here.
const FQ = { label: 'FlavorQueste public menu · 23 Aug 2026', url: 'https://flavorqueste.com/restaurants/intercontinental/cactus-restaurant/menu' };
const LEGIT = { label: 'Legit.ng menu guide · 26 Jun 2025', url: 'https://www.legit.ng/ask-legit/guides/1660026-cactus-restaurant-lagos-menu-price-list-what-expect' };

export const PUBLIC_MENU = [
  { id: 'fish-and-chips', name: 'Fish and Chips', category: 'meals', price: 26000, source: FQ, image: 'grilled-chicken', note: 'Traditional fish and chips with french fries and tartar sauce' },
  { id: 'grilled-salmon', name: 'Grilled Salmon Fillet', category: 'meals', price: 48000, source: FQ, note: '250g chargrilled salmon with garlic aioli' },
  { id: 'pork-ribs', name: 'Pork Ribs', category: 'meals', price: 78000, source: FQ, note: '1kg grilled ribs with BBQ sauce and a choice of side' },
  { id: 'boneless-half-chicken', name: 'Boneless Half Chicken Grilled', category: 'meals', price: 22000, source: LEGIT, image: 'grilled-chicken', note: 'Marinated and char-grilled' },
  { id: 'club-sandwich', name: 'Club Sandwich', category: 'meals', price: 22000, source: FQ, note: 'Chicken breast, mozzarella, bacon, tomato, lettuce and egg' },
  { id: 'suya-pizza', name: 'Suya Pizza', category: 'meals', price: 21000, source: FQ, note: 'Tomato sauce, mozzarella, suya, onions and chilli' },
  { id: 'teriyaki-noodles', name: 'Teriyaki Noodles', category: 'meals', price: 15000, source: FQ, note: 'Egg noodles stir-fried with vegetables' },
  { id: 'jollof-rice-side', name: 'Jollof Rice (side)', category: 'meals', price: 5000, source: FQ, image: 'jollof-rice', note: 'Also offered as a side with main courses' },
  { id: 'english-breakfast', name: 'English Breakfast', category: 'breakfast', price: 19000, source: FQ, note: 'Three fried eggs with bacon, sausage, hash brown, baked beans and grilled tomatoes' },
  { id: 'philly-steak-omelette', name: 'Philly Steak Omelette', category: 'breakfast', price: 25000, source: FQ, note: 'Three-egg omelette with mushroom, peppers, steak and double cheese' },
  { id: 'pancake', name: 'Pancake', category: 'breakfast', price: 5000, source: FQ, note: 'Price is per pancake; toppings extra' },
  { id: 'bakery-note', name: 'Fresh Bread, Cakes & Pastries', category: 'bakery', price: null, source: null, image: 'fresh-pastries', note: 'In-house bakery is publicly documented; individual items and prices await approval' },
  { id: 'molten-chocolate-cake', name: 'Molten Chocolate Cake', category: 'desserts', price: 14000, source: FQ, image: 'chocolate-cake', note: 'Hot chocolate cake with vanilla artisan gelato' },
  { id: 'chocolate-mousse-cake', name: 'Chocolate Mousse Cake', category: 'desserts', price: 16000, source: FQ, note: 'Rich and creamy mousse slice' },
  { id: 'brownie', name: 'Brownie', category: 'desserts', price: 14000, source: FQ, note: 'Served with vanilla ice cream, caramel sauce and caramel nuts' },
  { id: 'banana-split', name: 'Banana Split', category: 'desserts', price: 13000, source: FQ, note: 'Fresh banana, two scoops vanilla ice cream and chocolate sauce' },
  { id: 'milkshake', name: 'Milkshake', category: 'drinks', price: 14000, source: LEGIT, note: 'Listed under desserts/drinks in public menu guides' },
  { id: 'happy-kids', name: 'Happy Kids', category: 'kids', price: 13000, source: FQ, note: 'Mini burger, two nuggets, sausage, donut and french fries' },
  { id: 'kids-nuggets', name: 'Nuggets (Kids Menu)', category: 'kids', price: 11000, source: FQ, note: 'Breaded chicken bites with french fries' },
];

export const img = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;
export const publicImg = (name) => `${import.meta.env.BASE_URL}images/public-cactus/${name}.jpg`;
