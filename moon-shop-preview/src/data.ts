import { Product } from './types';

// Real Moon Spices & Groceries catalog — matches moonmarket.in.
// Only products with a confirmed real price are listed here (cart requires a fixed price).
export const PRODUCTS: Product[] = [
  {
    id: 'combo-almonds-cashews',
    name: 'Almonds & Cashews Combo',
    category: 'Combos',
    description:
      "Can't choose between our Premium Almonds and Whole Cashews? Get both in one pack — 250g of each, at a special combo price.",
    price: 880,
    originalPrice: 1100,
    weightOptions: ['250g Each'],
    image: '/products/combo-almonds-cashews.webp',
    isBestseller: true,
    additionalInfo: [
      '250g Premium Almonds + 250g Whole Cashews',
      'Best value — save over buying separately',
      'No added sugar or preservatives',
      'Sun-dried',
    ],
  },
  {
    id: 'almonds',
    name: 'Premium Almonds',
    category: 'Dry Fruits',
    group: 'Almonds',
    description:
      "Our Premium Almonds are sourced from the finest orchards and hand-sorted for size and quality. Naturally rich in protein, fibre, and healthy fats, they make a wholesome everyday snack or a thoughtful gift for the ones you love.",
    price: 550,
    weightOptions: ['250g', '500g'],
    pricesByWeight: { '250g': 550, '500g': 1100 },
    image: '/products/almonds-250g.webp',
    imagesByWeight: { '250g': '/products/almonds-250g.webp', '500g': '/products/almonds-500g.webp' },
    isBestseller: true,
    additionalInfo: [
      'Rich source of Vitamin E',
      'High in protein & fibre',
      'No added sugar or preservatives',
      'Sun-dried',
    ],
  },
  {
    id: 'california-almonds',
    name: 'California Almonds',
    category: 'Dry Fruits',
    group: 'Almonds',
    description:
      "Our California Almonds are sourced for consistent size and a rich, nutty flavour. Available in 50g, 100g, and 500g packs to suit everyday snacking or stocking up.",
    price: 100,
    weightOptions: ['50g', '100g', '500g'],
    pricesByWeight: { '50g': 100, '100g': 200, '500g': 1000 },
    image: '/products/california-almonds-50g.webp',
    imagesByWeight: {
      '50g': '/products/california-almonds-50g.webp',
      '100g': '/products/california-almonds-100g.webp',
      '500g': '/products/california-almonds-500g.webp',
    },
    additionalInfo: [
      'Rich source of Vitamin E',
      'High in protein & fibre',
      'No added sugar or preservatives',
      'Sun-dried',
    ],
  },
  {
    id: 'badam-sonora',
    name: 'Badam Sonora',
    category: 'Dry Fruits',
    group: 'Almonds',
    description:
      "Badam Sonora is a premium almond variety prized for its bold flavour and firm bite. Hand-sorted and packed fresh in a 250g pack.",
    price: 650,
    weightOptions: ['250g'],
    image: '/products/badam-sonora-250g.webp',
    additionalInfo: [
      'Rich source of Vitamin E',
      'High in protein & fibre',
      'No added sugar or preservatives',
      'Sun-dried',
    ],
  },
  {
    id: 'almonds-jumbo',
    name: 'Almonds Jumbo',
    category: 'Dry Fruits',
    group: 'Almonds',
    description:
      "Almonds Jumbo are extra-large, hand-picked almonds for those who want more nut in every bite. Packed fresh in a 500g pack.",
    price: 1100,
    weightOptions: ['500g'],
    image: '/products/almonds-jumbo-500g.webp',
    additionalInfo: [
      'Rich source of Vitamin E',
      'High in protein & fibre',
      'No added sugar or preservatives',
      'Sun-dried',
    ],
  },
  {
    id: 'cashews',
    name: 'Whole Cashews',
    category: 'Dry Fruits',
    description:
      "Our Whole Cashews (W240 grade) are prized for their smooth, creamy texture and delicate sweetness. Carefully cleaned and graded, each kernel is packed to lock in freshness — perfect for snacking, gifting, or your festive kitchen.",
    price: 550,
    weightOptions: ['250g', '500g'],
    pricesByWeight: { '250g': 550, '500g': 1100 },
    image: '/products/cashews-250g.webp',
    imagesByWeight: { '250g': '/products/cashews-250g.webp', '500g': '/products/cashews-500g.webp' },
    isBestseller: true,
    additionalInfo: [
      'Good source of healthy fats',
      'Rich in magnesium & copper',
      'Hand-sorted, whole kernels',
      'No added sugar or preservatives',
    ],
  },
  {
    id: 'raisins',
    name: 'Golden Raisins',
    category: 'Dry Fruits',
    description:
      "Our Golden Raisins are sun-dried and hand-cleaned to bring out their natural sweetness and soft, juicy bite. A versatile pantry staple, perfect for snacking, baking, or finishing off your favourite festive dishes.",
    price: 350,
    weightOptions: ['250g'],
    image: '/products/raisins.webp',
    additionalInfo: [
      'Naturally sweet — no added sugar',
      'Good source of iron & potassium',
      'Hand-cleaned, plump kernels',
      'Sun-dried',
    ],
  },
  {
    id: 'dried-figs',
    name: 'Dried Figs',
    category: 'Dry Fruits',
    description:
      "Our Dried Figs (Anjeer) are naturally sun-dried to bring out their rich, honeyed sweetness and soft, chewy texture. A wholesome everyday snack, perfect for gifting or adding to your daily diet.",
    price: 350,
    weightOptions: ['250g'],
    image: '/products/dry-figs.webp',
    additionalInfo: [
      'Naturally sweet — no added sugar',
      'Good source of dietary fibre',
      'Rich in calcium & potassium',
      'Sun-dried',
    ],
  },
  {
    id: 'moon-dry-dates',
    name: 'Moon Dry Fruits Dry Dates',
    category: 'Dry Fruits',
    description:
      "Moon Dry Fruits Dry Dates are naturally sun-dried to preserve their deep caramel sweetness and soft, chewy texture. A traditional favourite, they're perfect for snacking, festive sweets, or adding to your daily diet as a natural energy boost.",
    price: 280,
    weightOptions: ['250g'],
    image: '/products/dry-dates.webp',
    isBestseller: true,
    additionalInfo: [
      'Naturally sweet — no added sugar',
      'Good source of dietary fibre',
      'Rich in iron & potassium',
      'Sun-dried',
    ],
  },
  {
    id: 'chia-seeds',
    name: 'Chia Seeds',
    category: 'Seeds',
    description:
      'Our Chia Seeds are naturally rich in fibre and omega-3s, with a mild, nutty flavour. Soak them in water or milk, or add to smoothies and salads for a wholesome nutritional boost.',
    price: 120,
    weightOptions: ['100g', '250g'],
    pricesByWeight: { '100g': 120, '250g': 300 },
    image: '/products/chia-seeds-100g.webp',
    imagesByWeight: { '100g': '/products/chia-seeds-100g.webp', '250g': '/products/chia-seeds-250g.webp' },
    additionalInfo: [
      'Rich in omega-3 fatty acids',
      'High in dietary fibre',
      'Good source of plant protein',
      'No additives',
    ],
  },
  {
    id: 'musk-melon-seeds',
    name: 'Musk Melon Seeds',
    category: 'Seeds',
    description:
      'Our Musk Melon Seeds are cleaned and hand-sorted for a light, crunchy bite. A nutritious addition to salads, trail mixes, or enjoyed on their own as a healthy snack.',
    price: 150,
    weightOptions: ['100g'],
    image: '/products/musk-melon-seeds.webp',
    additionalInfo: [
      'Good source of healthy fats',
      'Rich in magnesium',
      'Hand-cleaned & sorted',
      'No additives',
    ],
  },
  {
    id: 'melon-seeds',
    name: 'Melon Seeds',
    category: 'Seeds',
    description:
      'Our Melon Seeds are naturally cleaned and sorted for a crisp, nutty bite. Perfect for snacking, garnishing, or adding to your favourite recipes for extra crunch and nutrition.',
    price: 130,
    weightOptions: ['100g'],
    image: '/products/melon-seeds.webp',
    additionalInfo: [
      'Good source of healthy fats & protein',
      'Rich in magnesium & zinc',
      'Hand-cleaned & sorted',
      'No additives',
    ],
  },
  {
    id: 'black-sesame-seeds',
    name: 'Black Sesame Seeds',
    category: 'Seeds',
    description:
      'Our Black Sesame Seeds are cleaned and hand-sorted for a rich, nutty aroma. A staple in Indian and Asian cooking, perfect for garnishing, baking, or making chikki and laddoos.',
    price: 60,
    weightOptions: ['100g', '250g'],
    pricesByWeight: { '100g': 60, '250g': 150 },
    image: '/products/til-kala.webp',
    imagesByWeight: { '100g': '/products/til-kala.webp', '250g': '/products/til-kala-250g.webp' },
    additionalInfo: [
      'Rich in calcium & iron',
      'Good source of healthy fats',
      'Hand-cleaned & sorted',
      'No additives',
    ],
  },
  {
    id: 'pumpkin-seeds',
    name: 'Pumpkin Seeds',
    category: 'Seeds',
    description:
      'Our Pumpkin Seeds are cleaned and hand-sorted for a satisfying crunch and nutty flavour. Enjoy them as a snack, or add to salads, granola, and baked goods for extra nutrition.',
    price: 140,
    weightOptions: ['100g', '250g'],
    pricesByWeight: { '100g': 140, '250g': 350 },
    image: '/products/pumpkin-seeds-100g.webp',
    imagesByWeight: { '100g': '/products/pumpkin-seeds-100g.webp', '250g': '/products/pumpkin-seeds-250g.webp' },
    additionalInfo: [
      'Rich in magnesium & zinc',
      'Good source of plant protein',
      'Hand-cleaned & sorted',
      'No additives',
    ],
  },
  {
    id: 'flax-seeds',
    name: 'Flax Seeds',
    category: 'Seeds',
    description:
      'Our Flax Seeds are cleaned and hand-sorted, naturally rich in fibre and omega-3s. Add them to rotis, smoothies, or your daily diet for an easy nutritional boost.',
    price: 70,
    weightOptions: ['100g'],
    image: '/products/flax-seeds.webp',
    additionalInfo: [
      'Rich in omega-3 fatty acids',
      'High in dietary fibre',
      'Hand-cleaned & sorted',
      'No additives',
    ],
  },
  {
    // NOTE: the 100g price is a PLACEHOLDER (owner has only confirmed the
    // real 250g price so far) — swap in the real 100g price when known.
    id: 'jeera',
    name: 'Jeera (Cumin Seeds)',
    category: 'Whole Spices',
    description:
      'Our Jeera (Cumin Seeds) has a warm, earthy aroma that forms the base of countless Indian dishes. Essential for tempering dals, curries, and rice.',
    price: 130,
    weightOptions: ['100g', '250g'],
    pricesByWeight: { '250g': 150 },
    image: '/products/jeera-100g.webp',
    imagesByWeight: { '250g': '/products/jeera-250g.webp' },
    isBestseller: true,
    additionalInfo: ['Warm, earthy aroma', 'Kitchen essential', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'sarso-kali',
    name: 'Sarso Kali (Black Mustard Seeds)',
    category: 'Whole Spices',
    description:
      'Our Sarso Kali (Black Mustard Seeds) has a pungent, nutty bite once tempered in hot oil. A South Indian and Bengali kitchen essential.',
    price: 20,
    weightOptions: ['100g'],
    image: '/products/sarso-kali-100g.webp',
    additionalInfo: ['Pungent, nutty flavour', 'South Indian & Bengali staple', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'rai',
    name: 'Rai (Mustard Seeds)',
    category: 'Whole Spices',
    description:
      'Our Rai (Mustard Seeds) is an everyday tempering spice with a sharp, pungent flavour that mellows into a nutty warmth when cooked in hot oil.',
    price: 40,
    weightOptions: ['100g'],
    image: '/products/rai-100g.webp',
    additionalInfo: ['Sharp, pungent flavour', 'Everyday tempering spice', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'sounf-maheen',
    name: 'Sounf Maheen (Small Fennel Seeds)',
    category: 'Whole Spices',
    description:
      'Our Sounf Maheen (fine fennel seeds) has a sweet, delicate aroma. Enjoyed after meals as a mouth freshener, or used to add gentle sweetness to curries and teas.',
    price: 80,
    weightOptions: ['100g'],
    image: '/products/sounf-maheen-100g.webp',
    additionalInfo: ['Sweet, delicate aroma', 'Popular after-meal freshener', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'sauf-moti',
    name: 'Sauf Moti (Large Fennel Seeds)',
    category: 'Whole Spices',
    description:
      'Our Sauf Moti (large fennel seeds) has a bold, sweet aroma with a bigger, crunchier bite than fine fennel. Popular as a mouth freshener or brewed into a soothing tea.',
    price: 60,
    weightOptions: ['100g'],
    image: '/products/sauf-moti-100g.webp',
    additionalInfo: ['Bold, sweet aroma', 'Large, crunchy seeds', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'sarso-peeli',
    name: 'Sarso Peeli (Yellow Mustard Seeds)',
    category: 'Whole Spices',
    description:
      'Our Sarso Peeli (Yellow Mustard Seeds) brings a sharp, tangy bite. A staple tempering spice across Indian kitchens, essential for pickles, dals, and curries.',
    price: 30,
    weightOptions: ['100g'],
    image: '/products/sarso-peeli-100g.webp',
    additionalInfo: ['Sharp, tangy flavour', 'Essential tempering spice', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'posta-dana',
    name: 'Posta Dana (Poppy Seeds)',
    category: 'Whole Spices',
    description:
      'Our Posta Dana (Poppy Seeds) has a mild, nutty flavour. Used to thicken and enrich gravies, or roasted for garnishing sweets and snacks.',
    price: 300,
    weightOptions: ['100g'],
    image: '/products/posta-dana-100g.webp',
    additionalInfo: ['Mild, nutty flavour', 'Used to enrich gravies', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'ajwain',
    name: 'Ajwain (Carrom Seeds)',
    category: 'Whole Spices',
    description:
      'Our Ajwain (Carrom Seeds) has a sharp, thyme-like aroma and a warm, slightly bitter bite. A classic tempering spice in Indian cooking, and a traditional favourite for digestive teas.',
    price: 60,
    weightOptions: ['100g'],
    image: '/products/ajwain-100g.webp',
    additionalInfo: ['Sharp, aromatic flavour', 'Popular in tempering & parathas', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'kalonji',
    name: 'Kalonji (Nigella Seeds)',
    category: 'Whole Spices',
    description:
      'Our Kalonji (Nigella Seeds) has a sharp, peppery bite with subtle onion-like notes. A classic tempering spice for naan, pickles, and vegetable curries.',
    price: 60,
    weightOptions: ['100g'],
    image: '/products/kalonji-100g.webp',
    additionalInfo: ['Sharp, peppery flavour', 'Popular in pickles & naan', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'kali-mirch',
    name: 'Kali Mirch (Black Pepper)',
    category: 'Whole Spices',
    description:
      'Our Kali Mirch (whole black peppercorns) has a sharp, woody heat. A universal kitchen essential for seasoning, tempering, and finishing dishes.',
    price: 160,
    weightOptions: ['100g'],
    image: '/products/kali-mirch.webp',
    additionalInfo: ['Sharp, woody heat', 'Universal seasoning essential', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'chilli-whole',
    name: 'Chilli Whole',
    category: 'Whole Spices',
    description:
      'Our Chilli Whole (dried red chillies) brings a deep, smoky heat to tempering, curries, and pickles. Sun-dried and hand-sorted for consistent colour and spice.',
    price: 60,
    weightOptions: ['100g'],
    image: '/products/chilli-whole-100g.webp',
    additionalInfo: ['Deep, smoky heat', 'Popular in tempering & pickles', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'coriander-whole',
    name: 'Coriander Whole',
    category: 'Whole Spices',
    description:
      'Our Coriander Whole has a mild, citrusy aroma and is a base spice for countless Indian curries and masalas. Dry roast and grind fresh for the best flavour.',
    price: 100,
    weightOptions: ['250g'],
    image: '/products/coriander-whole-250g.webp',
    additionalInfo: ['Mild, citrusy aroma', 'Base spice for curries & masalas', 'Cleaned & sorted', 'No additives'],
  },
  {
    // NOTE: price is a PLACEHOLDER (owner has not confirmed the real
    // 100g price for this product yet) — swap in the real price before
    // relying on this for actual sales.
    id: 'garam-masala-whole',
    name: 'Garam Masala Whole',
    category: 'Whole Spices',
    description:
      'Our Garam Masala Whole is a fragrant blend of whole spices — cinnamon, cloves, star anise, black pepper, cardamom, bay leaf and more — for tempering and slow-cooked dishes.',
    price: 150,
    weightOptions: ['100g'],
    image: '/products/garam-masala-whole-100g.webp',
    additionalInfo: ['Fragrant whole-spice blend', 'For tempering & slow cooking', 'Cleaned & sorted', 'No additives'],
  },
  {
    id: 'kuttu-atta',
    name: 'Kuttu Atta',
    category: 'Speciality Flours',
    description:
      "Our Kuttu Atta (buckwheat flour) is milled from premium buckwheat for a fine, soft texture — perfect for vrat/fasting recipes like puris and parathas, or as a gluten-free flour for everyday cooking.",
    price: 180,
    weightOptions: ['250g'],
    image: '/products/kuttu-atta.webp',
    additionalInfo: [
      'Naturally gluten-free',
      'Good source of protein & fibre',
      'Ideal for vrat/fasting recipes',
      'No additives',
    ],
  },
  {
    id: 'singhara-atta',
    name: 'Singhara Atta',
    category: 'Speciality Flours',
    description:
      "Our Singhara Atta (water chestnut flour) is ground fresh for a light, delicate texture — a traditional favourite for vrat/fasting meals, giving puris and pakoras their signature crisp bite.",
    price: 100,
    weightOptions: ['250g'],
    image: '/products/singhara-atta.webp',
    additionalInfo: [
      'Naturally gluten-free',
      'Good source of potassium',
      'Ideal for vrat/fasting recipes',
      'No additives',
    ],
  },
];

/**
 * The price actually charged for a given pack size. Used by the storefront
 * and by the serverless order routes, so a customer is never quoted one
 * price and charged another.
 */
export function priceFor(product: Product, weight?: string): number {
  if (!weight) return product.price;
  return product.pricesByWeight?.[weight] ?? product.price;
}

/** The real pack photo for a given weight, when one exists. */
export function imageFor(product: Product, weight?: string): string {
  if (!weight) return product.image;
  return product.imagesByWeight?.[weight] ?? product.image;
}

export const CATEGORIES = [
  { name: 'Whole Spices', image: '/products/jeera-100g.webp' },
  { name: 'Seeds', image: '/products/pumpkin-seeds-100g.webp' },
  { name: 'Dry Fruits', image: '/products/almonds-250g.webp' },
  { name: 'Speciality Flours', image: '/products/kuttu-atta.webp' },
  { name: 'Combos', image: '/products/combo-almonds-cashews.webp' },
];

/** Shared pastel palette used to give each category a colorful identity across the site. */
export const CATEGORY_COLORS: Record<string, string> = {
  'Whole Spices': '#F1E3A8', // mustard
  'Seeds': '#DCE3C8', // sage
  'Dry Fruits': '#F0D9C7', // peach
  'Speciality Flours': '#F3E4C0', // gold sand
  'Combos': '#E6CFD6', // rose
  'Bulk Items': '#C9A876', // bronze — distinct from the pastel product categories
};

export const PALETTE = ['#F3E4C0', '#F0D9C7', '#E6CFD6', '#DCE3C8', '#F1E3A8', '#D8E2E0'];

/** Single shared background for every product photo tile, so product grids read as one consistent set regardless of category. */
export const PRODUCT_TILE_BG = '#F3E4C0';
