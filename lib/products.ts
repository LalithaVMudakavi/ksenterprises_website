import { Product } from './types'

export const CATEGORIES = {
  oils: 'Wood-Pressed Oils',
  ghee: 'Ghee',
  honey: 'Honey',
  'healthy-foods': 'Healthy Foods',
  butter: 'Butter',
  // medicines: 'Ayurvedic Medicines',
}

export const products: Product[] = [
  // Cold-Pressed Oils
  {
    id: '1',
    name: 'Castor Oil - Wood Pressed',
    description: 'Traditional wood-pressed castor oil extracted without heat or chemicals. Commonly used for hair care, skin care, and therapeutic applications.',

   
      variants: [
    { unit: '1L', price: 320 },
    { unit: '500ML', price: 170 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/castor-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
    benefits: ['Promotes Hair Growth','Skin Nourishment','Chemical-Free'],
    certification: 'Organic Certified',
  },

     {
    id: '2',
    name: 'Badam-Oil - Cold Extracted',
    description: 'Pure cold-extracted badam (almond) oil rich in vitamin E and healthy nutrients. Suitable for cooking, skincare, and hair care.',

     variants: [
    { unit: '1L', price: 3000 },
    { unit: '500ML', price: 1500 },
    { unit: '200ML', price: 500 },
  ],

    image: '/images/badam-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Vitamin E Rich', 'Supports Skin Health', 'Heart Healthy Fats'],
  },

  {
    id: '3',
    name: 'Groundnut Oil - Wood Pressed',
    description: 'Traditional wood-pressed groundnut oil made without chemicals or refining. Rich aroma and ideal for everyday cooking.',

    
      variants: [
    { unit: '1L', price: 360 },
    { unit: '5L', price: 1750 },
    { unit: '500ML', price: 200 },
    { unit: '200ML', price: 100 },
  ],


    image: '/images/groundnut-oil.png',
    category: 'oils',
    rating: 4.7,
    reviewCount: 198,
    inStock: true,
    benefits: ['Vitamin E Rich','Good for Cooking','Chemical-Free'],
  },
      {
    id: '4',
    name: 'Mustard-Oil - Cold Extracted',
    description:'Cold-extracted mustard oil with natural pungency and nutrients preserved. Traditionally used for cooking and massage.',

   
      variants: [
    { unit: '1L', price: 480 },
    { unit: '500ML', price: 200 },
    { unit: '200ML', price: 120 },
  ],

    image: '/images/mustard-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Rich in Omega Fatty Acids','Supports Heart Health','Natural Antibacterial Properties'],
  },

  {
    id: '5',
    name: 'Sesame Oil - Cold Extracted',
    description: 'Pure cold-extracted sesame oil prepared using traditional methods. Widely used in cooking and Ayurvedic practices.',
       
      variants: [
    { unit: '1L', price: 520 },
    { unit: '5L', price: 2500 },
    { unit: '500ML', price: 270 },
    { unit: '200ML', price: 150 },
  ],

    image: '/images/sesame-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Calcium Rich','Supports Bone Health','Natural Antioxidants'],
  },

  {
    id: '6',
    name: 'Safflower-Oil - Cold Extracted',
    description: 'Cold-extracted safflower oil with light texture and healthy unsaturated fats. Suitable for daily cooking.',
    
      variants: [
    { unit: '1L', price: 580 },
    { unit: '5L', price: 1900 },
    { unit: '500ML', price: 310 },
  ],

    image: '/images/safflower-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Supports Heart Health','Rich in Unsaturated Fats','Light for Cooking'],
  },

    {
    id: '7',
    name: 'Deepam-Oil',
    description: 'Traditional deepam oil blend specially prepared for lighting lamps during पूजा and spiritual rituals.',
    
      variants: [
    { unit: '1L', price: 180 },
    { unit: '500ML', price: 90 },
    { unit: '200ML', price: 50 },
  ],

    image: '/images/deepam-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Traditional Usage','Pleasant Aroma','Long Burning'],
  },

     {
    id: '8',
    name: 'Bhringaraj-Oil - Cold Extracted',
    description: 'Cold-extracted bhringaraj oil traditionally used for hair nourishment and scalp care.',
   
      variants: [
    { unit: '500ML', price: 200 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/bhringaraj-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Supports Hair Growth','Scalp Nourishment','Cooling Effect'],
  },

    {
    id: '9',
    name: 'Sunflower-Oil - Cold Extracted',
    description: 'Pure cold-extracted sunflower oil with natural nutrients retained. Ideal for healthy everyday cooking.',
   
      variants: [
    { unit: '1L', price: 350 },
     { unit: '5L', price: 1750 },
    { unit: '500ML', price: 180 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/sunflower-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Vitamin E Rich','Light Cooking Oil','Heart Friendly'],
  },

    {
    id: '10',
    name: 'Coconut Oil',
    description: 'Pure cold-pressed coconut oil made from fresh coconuts without refining or chemicals. Retains natural aroma and nutrients.',
    
      variants: [
    { unit: '1L', price: 600 },
    { unit: '5L', price: 2950 },
    { unit: '500ML', price: 320 },
    { unit: '200ML', price: 150 },
  ],

    image: '/images/coconut-oil.png',
    category: 'oils',
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    benefits: ['MCT Oils', 'Immune Support', 'Pure & Natural'],
    certification: 'Organic Certified',
  },

   {
    id: '11',
    name: 'Niger Oil - Wood Pressed',
    description: 'Traditional wood-pressed niger seed oil with rich flavor and natural nutrients preserved.',
    
      variants: [
    { unit: '1L', price: 700 },
    { unit: '500ML', price: 360 },
    { unit: '200ML', price: 160 },
  ],

    image: '/images/niger-oil.png',
    category: 'oils',
    rating: 4.6,
    reviewCount: 156,
    inStock: true,
    benefits: ['Rich in Healthy Fats','Traditional Cooking Oil','Chemical-Free'],
  },
 
  {
    id: '12',
    name: 'Pongamia-Oil - Cold Extracted',
    description: 'Cold-extracted pongamia oil traditionally used for skincare, agricultural, and external applications.',
 
      variants: [
    { unit: '1L', price: 360 },
    { unit: '500ML', price: 200 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/pongamia-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Natural Skin Support','Traditional External Use','Chemical-Free'],
  },

  {
    id: '13',
    name: 'Neem-Oil - Cold Extracted',
    description: 'Pure cold-extracted neem oil traditionally used for skincare, hair care, and natural plant care.',
   
      variants: [
    { unit: '1L', price: 600},
    { unit: '500ML', price: 300 },
    { unit: '200ML', price: 120},
  ],

    image: '/images/neem-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Supports Skin Care','Natural Antibacterial Properties','Hair & Scalp Care'],
  },
  // Ghee
  {
    id: '14',
    name: 'Organic Ghee - Premium Desi',
    description: 'Pure cow ghee made from grass-fed A2 cows. Traditionally clarified with no additives.',
   
      variants: [
    { unit: '500ML', price: 620 },
    { unit: '250ML', price: 320 },
  ],

    image: '/images/organic-ghee.png',
    category: 'ghee',
    rating: 4.9,
    reviewCount: 523,
    inStock: true,
    benefits: ['A2 Milk Source', 'Grass-Fed', 'Butyric Acid', 'Gut Health'],
    certification: 'Organic Certified',
  },

    {
    id: '15',
    name: 'Desi Ghee - Premium Desi',
    description: 'Pure buffalo ghee made from grass-fed A2 buffalo. Traditionally clarified with no additives.',
 
      variants: [
    { unit: '500ML', price: 520 },
    { unit: '250ML', price: 270 },
  ],

    image: '/images/buffalo-ghee.png',
    category: 'ghee',
    rating: 4.9,
    reviewCount: 523,
    inStock: true,
    benefits: ['A2 Milk Source', 'Grass-Fed', 'Butyric Acid', 'Gut Health'],
    certification: 'Organic Certified',
  },

  {
    id: '16',
    name: 'Butter',
    description: 'Pure cow Butter, traditionally made. Superior to regular butter for better digestion.',

      variants: [
    { unit: '500ML', price: 500 },
    { unit: '250ML', price: 260 },
  ],

    image: '/images/butter.png',
    category: 'butter',
    rating: 4.7,
    reviewCount: 289,
    inStock: true,
    benefits: ['A2 Milk', 'Digestive Health', 'Energy Booster'],
  },
    {
    id: '17',
    name: 'Butter',
    description: 'Pure buffalo Butter, traditionally made. Superior to regular butter for better digestion.',
  
      variants: [
    { unit: '500ML', price: 390 },
    { unit: '250ML', price: 200 },
  ],

    image: '/images/buffalo-butter.png',
    category: 'butter',
    rating: 4.7,
    reviewCount: 289,
    inStock: true,
    benefits: ['A2 Milk', 'Digestive Health', 'Energy Booster'],
  },
  // Honey
  {
    id: '18',
    name: 'Honey',
    description: 'Pure honey. No additives, no heating, completely natural.',
    
      variants: [
    { unit: '500gm', price: 300 },
    { unit: '200gm', price: 180 },
  ],

    image: '/images/honey.png',
    category: 'honey',
    rating: 4.8,
    reviewCount: 341,
    inStock: true,
    benefits: ['Raw & Unheated', 'Natural Enzymes', 'Immune Booster', 'Energy'],
    certification: 'Organic Certified',
  },

  {
    id: '19',
    name: 'Jaggery - Organic',
    description: 'Organically processed natural jaggery packed with minerals. A healthy alternative to refined sugar for daily consumption.',
  
      variants: [
    { unit: '1kg', price: 100},
    { unit: '500gm', price: 50 },
  ],

    image: '/images/organic-jaggary.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Natural Sweetener', 'Iron Rich', 'Energy', 'Digestive Health'],
  },
  {
    id: '20',
    name: 'Natural Jaggery Powder- Organic',
    description: 'Organically processed natural jaggery powder packed with minerals. A healthy alternative to refined sugar for daily consumption.',
  
      variants: [
    { unit: '1kg', price: 100},
    { unit: '500gm', price: 50 },
  ],

    image: '/images/jaggary-powder.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Iron Rich', 'Purifies blood', 'Increases Immunity', 'Instatnt Energy', 'Cleanses the respiratory track'],
  },

    {
    id: '21',
    name: 'Malnad Semi-Solid Jaggery - Organic',
    description: 'Organically processed natural jaggery packed with minerals. A healthy alternative to refined sugar for daily consumption.',
   
      variants: [
    { unit: '1kg', price: 100 },
    { unit: '500gm', price: 50 },     
  ],

    image: '/images/malnad-jaggary.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Natural Sweetener', 'Iron Rich', 'Energy', 'Digestive Health'],
  },

  {
    id: '22',
    name: 'Groundnut',
    description: 'Premium quality raw groundnuts rich in protein and healthy fats. Ideal for cooking, snacking, and oil extraction.',
    
      variants: [
    { unit: '1kg', price: 80 },
    { unit: '500gm', price: 40  },
  ],

    image: '/images/groundnut.png',
    category: 'healthy-foods',
    rating: 4.6,
    reviewCount: 213,
    inStock: true,
    benefits: ['Nutrient Dense', 'Detox Support', 'Energy', 'Immunity Boost'],
    certification: 'Organic Certified',
  },

  {
    id: '23',
    name: 'Coconut',
    description: 'Fresh whole coconuts with natural goodness. Rich in nutrients, perfect for cooking, oil extraction, and daily use.',
    
      variants: [
    { unit: '1kg', price: 360 },
    { unit: '500gm', price: 200 },
    { unit: '200gm', price: 100 },
  ],

    image: '/images/coconut.png',
    category: 'healthy-foods',
    rating: 4.7,
    reviewCount: 298,
    inStock: true,
    benefits: ['Stress Relief', 'Better Sleep', 'Adaptor', 'Mental Clarity'],
    certification: 'Organic Certified',
  },

  {
    id: '24',
    name: 'Turmeric Powder - Organic',
    description: 'Pure organic turmeric powder with high curcumin content. Anti-inflammatory superfood.',
   
      variants: [
    { unit: '200gm', price: 100 },
  ],

    image: '/images/turmericpowder.png',
    category: 'healthy-foods',
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    benefits: ['Anti-inflammatory', 'Curcumin Rich', 'Immune Support', 'Joint Health'],
    certification: 'Organic Certified',
  },
    {
    id: '25',
    name: 'Pink Rock Salt',
    description:   'Naturally sourced Pink Rock Salt rich in essential minerals. Unrefined, chemical-free, and perfect for healthy everyday cooking.',
   
      variants: [
    { unit: '1kg', price: 80 },
    { unit: '500gm', price: 40 },
  ],

    image: '/images/pinkrocksalt.png',
    category: 'healthy-foods',
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    benefits: ['Rich in Essential Minerals','Supports Hydration','Balances Electrolytes','No Additives or Chemicals'],
    certification: 'Organic Certified',
  },
]

export const reviews = [
  {
    id: 'r1',
    productId: '1',
    author: 'Priya M.',
    rating: 5,
    title: 'Excellent quality groundnut oil',
    text: 'This is the best groundnut oil I have ever used. The taste is authentic and it does not have any chemical smell. Highly recommended!',
    date: '2024-03-15',
    helpful: 245,
  },
  {
    id: 'r2',
    productId: '1',
    author: 'Raj Kumar',
    rating: 4,
    title: 'Good quality, worth the price',
    text: 'Very satisfied with the product. The wood pressing method ensures all nutrients are preserved. Will order again.',
    date: '2024-03-10',
    helpful: 178,
  },
  {
    id: 'r3',
    productId: '6',
    author: 'Anjali S.',
    rating: 5,
    title: 'Pure A2 ghee - best for family',
    text: 'My kids have better digestion since we switched to this A2 ghee. The golden color and aroma are perfect. Thank you!',
    date: '2024-03-12',
    helpful: 412,
  },
]
