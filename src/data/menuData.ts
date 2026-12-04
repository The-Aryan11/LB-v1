export type CategoryId =
  | 'all'
  | 'cakes'
  | 'cupcakes'
  | 'pastries'
  | 'lb-special'
  | 'snacks';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  tagline: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  categories: Exclude<CategoryId, 'all'>[];
  primaryCategoryLabel: string;
  highlightNote: string;
  description: string;
  ingredients: string[];
  imageUrl: string;
  imageAlt: string;
  objectPosition?: string;
  accentTone: 'lemon' | 'blush' | 'woody' | 'cocoa';
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'All Menu', tagline: 'Full bakery collection' },
  { id: 'cakes', label: 'Cakes', tagline: 'Handcrafted 1/2 kg loaves & rounds' },
  { id: 'cupcakes', label: 'Cupcakes', tagline: 'Freshly baked individual muffins' },
  { id: 'pastries', label: 'Pastries', tagline: 'Cream-layered & ganache slices' },
  { id: 'lb-special', label: 'LB Special', tagline: 'Signature house recipes' },
  { id: 'snacks', label: 'Snacks', tagline: 'Tea-time slices & bakes' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dryfruit-delight',
    name: 'Dryfruit Delight',
    price: 500,
    unit: '1/2 kg',
    categories: ['cakes', 'lb-special'],
    primaryCategoryLabel: 'Cakes',
    highlightNote: 'Roasted Almonds & Pistachios',
    description:
      'A tender, warmly spiced crumb folded with slow-roasted almonds, green pistachios, cashews, and golden raisins for an understated celebration classic.',
    ingredients: ['California Almonds', 'Roasted Pistachios', 'Golden Raisins', 'Cultured Butter'],
    imageUrl: '/src/assets/images/cake_dryfruit_delight_1796392333482.jpg',
    imageAlt: 'Dryfruit Delight 1/2 kg cake topped with caramelized almonds, pistachios, cashews, and golden raisins on a blush pink stand',
    objectPosition: '50% 50%',
    accentTone: 'lemon',
  },
  {
    id: 'dryfruit-overload-ghee',
    name: 'Dryfruit Overload (with ghee)',
    price: 550,
    unit: '1/2 kg',
    categories: ['cakes', 'lb-special'],
    primaryCategoryLabel: 'LB Special',
    highlightNote: 'Pure Clarified Ghee Bake',
    description:
      'Our house signature bake crafted in fragrant pure ghee and crowned edge-to-edge with toasted nuts, caramelized cashews, and aromatic cardamom.',
    ingredients: ['Pure Desi Ghee', 'Caramelized Cashews', 'Pistachios & Almonds', 'Green Cardamom'],
    imageUrl: '/src/assets/images/hero_lavenshine_spread_1796392333052.jpg',
    imageAlt: 'Dryfruit Overload cake baked with pure ghee and studded with whole roasted pistachios and almonds',
    objectPosition: '18% 68%',
    accentTone: 'woody',
  },
  {
    id: 'chocolate-elite',
    name: 'Chocolate Élite',
    price: 550,
    unit: '1/2 kg',
    categories: ['cakes', 'pastries'],
    primaryCategoryLabel: 'Cakes & Pastries',
    highlightNote: 'Velvet Dark Ganache',
    description:
      'Deep cocoa sponge layered with silky dark chocolate ganache, finished with a glossy mirror glaze and sculpted dark chocolate ribbon curls.',
    ingredients: ['70% Dark Couverture', 'Dutch Cocoa Sponge', 'Fresh Whipped Cream', 'Chocolate Curls'],
    imageUrl: '/src/assets/images/cake_chocolate_elite_1796392334497.jpg',
    imageAlt: 'Chocolate Elite dark ganache layered cake with sculpted chocolate ribbon curls on a woody orange terracotta stand',
    objectPosition: '50% 48%',
    accentTone: 'cocoa',
  },
  {
    id: 'ganache-muffins',
    name: 'Ganache Muffins',
    price: 90,
    unit: 'per piece',
    categories: ['cupcakes', 'snacks'],
    primaryCategoryLabel: 'Cupcakes',
    highlightNote: 'Molten Cocoa Center',
    description:
      'Plush double-cocoa bakery muffins baked to a crackled dome and crowned with a glossy dark chocolate ganache drizzle.',
    ingredients: ['Single-Origin Cocoa', 'Dark Ganache Drizzle', 'Chocolate Chips', 'Brown Sugar'],
    imageUrl: '/src/assets/images/muffins_duo_showcase_1796392334540.jpg',
    imageAlt: 'Dark chocolate Ganache Muffins with glossy chocolate drizzle on a lemon travertine tray',
    objectPosition: '82% 56%',
    accentTone: 'cocoa',
  },
  {
    id: 'classic-vanilla-muffins',
    name: 'Classic Vanilla Muffins',
    price: 80,
    unit: 'per piece',
    categories: ['cupcakes', 'snacks'],
    primaryCategoryLabel: 'Cupcakes',
    highlightNote: 'Madagascar Vanilla Bean',
    description:
      'Golden, airy vanilla bean muffins with a crisp pearl-sugar crown and tender buttery crumb—ideal alongside morning coffee or evening tea.',
    ingredients: ['Madagascar Vanilla Bean', 'Golden Farm Butter', 'Raw Cane Sugar', 'Buttermilk'],
    imageUrl: '/src/assets/images/muffins_duo_showcase_1796392334540.jpg',
    imageAlt: 'Golden Classic Vanilla Muffins with sugar-kissed domed tops on a blush linen and lemon tray',
    objectPosition: '22% 48%',
    accentTone: 'lemon',
  },
  {
    id: 'tutti-fruti-tea-cake',
    name: 'Tutti Fruti (Tea Cake)',
    price: 450,
    unit: '1/2 kg',
    categories: ['cakes', 'snacks'],
    primaryCategoryLabel: 'Snacks',
    highlightNote: 'Nostalgic Tea-Time Loaf',
    description:
      'A classic golden butter tea cake generously speckled with jewel-toned candied fruits and subtle citrus zest, sliced cleanly for tea gatherings.',
    ingredients: ['Candied Papaya & Citrus', 'Whipped Sweet Butter', 'Orange Zest', 'Soft Cake Flour'],
    imageUrl: '/src/assets/images/cake_tutti_fruti_1796392334444.jpg',
    imageAlt: 'Tutti Fruti Tea Cake slice studded with colorful candied fruits on a handcrafted woody orange ceramic plate',
    objectPosition: '26% 62%',
    accentTone: 'blush',
  },
  {
    id: 'tutti-fruti-cream-cake',
    name: 'Tutti Fruti (Cream Cake)',
    price: 450,
    unit: '1/2 kg',
    categories: ['cakes', 'pastries'],
    primaryCategoryLabel: 'Pastries & Cakes',
    highlightNote: 'Whipped Vanilla Frosting',
    description:
      'Moist vanilla sponge layered with cloud-light whipped cream, jewel-toned candied fruits, and pistachio crumble.',
    ingredients: ['Whipped Dairy Cream', 'Candied Fruit Medley', 'Pistachio Slivers', 'Vanilla Sponge'],
    imageUrl: '/src/assets/images/cake_tutti_fruti_1796392334444.jpg',
    imageAlt: 'Layered Tutti Fruti Cream Cake frosted with whipped vanilla cream and candied cherries',
    objectPosition: '74% 38%',
    accentTone: 'blush',
  },
  {
    id: 'gluten-free-cake',
    name: 'Gluten-Free Cake',
    price: 550,
    unit: '1/2 kg',
    categories: ['cakes', 'lb-special'],
    primaryCategoryLabel: 'LB Special',
    highlightNote: 'Stone-Milled Almond Flour',
    description:
      'Richly textured dark cocoa and finely milled almond flour sponge topped with toasted almond flakes and a delicate dusting of sugar.',
    ingredients: ['100% Almond Flour', 'Natural Cocoa', 'Toasted Almond Flakes', 'Pure Vanilla'],
    imageUrl: '/src/assets/images/cake_gluten_free_1796392334699.jpg',
    imageAlt: 'Gluten-Free almond and dark cocoa cake topped with toasted almond slices on a chocolate brown plate',
    objectPosition: '50% 50%',
    accentTone: 'woody',
  },
];
