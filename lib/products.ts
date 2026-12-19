import { Product } from './types'

export const CATEGORIES = {
  oils: 'Wood-Pressed Oils',
  ghee: 'Ghee',
  honey: 'Honey',
  'healthy-foods': 'Healthy Foods',
  butter: 'Butter',
  'dry-fruits': 'Dry Fruits',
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

    image: '/images/woodpressed-oils/castor-oil.png',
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
    { unit: '1L', price: 5000 },
    { unit: '500ML', price: 2500 },
    { unit: '200ML', price: 1250 },
  ],

    image: '/images/woodpressed-oils/badam-oil.png',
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


    image: '/images/woodpressed-oils/groundnut-oil.png',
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
    { unit: '1L', price: 450 },
    { unit: '500ML', price: 225 },
  ],

    image: '/images/woodpressed-oils/mustard-oil.png',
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

    image: '/images/woodpressed-oils/sesame-oil.png',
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
    { unit: '5L', price: 2900 },
    { unit: '500ML', price: 310 },
  ],

    image: '/images/woodpressed-oils/safflower-oil.png',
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
    { unit: '1L', price: 200 },
    { unit: '500ML', price: 90 },
    { unit: '200ML', price: 50 },
  ],

    image: '/images/woodpressed-oils/deepam-oil.png',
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

    image: '/images/woodpressed-oils/bhringaraj-oil.png',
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
    { unit: '1L', price: 400 },
    { unit: '5L', price: 2000 },
    { unit: '500ML', price: 200 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/woodpressed-oils/sunflower-oil.png',
    category: 'oils',
    rating: 4.8,
    reviewCount: 167,
    inStock: true,
    benefits: ['Vitamin E Rich','Light Cooking Oil','Heart Friendly'],
  },

    {
    id: '10',
    name: 'Coconut Hair Oil',
    description: 'Pure cold-pressed coconut oil made from fresh coconuts without refining or chemicals. Retains natural aroma and nutrients.',
    
      variants: [
    { unit: '1L', price: 300 },
    { unit: '500ML', price: 170 },
    { unit: '200ML', price: 100 },
  ],

    image: '/images/woodpressed-oils/coconut-oil.png',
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

    image: '/images/woodpressed-oils/niger-oil.png',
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

    image: '/images/woodpressed-oils/pongamia-oil.png',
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
    { unit: '1L', price: 500},
    { unit: '500ML', price: 250 },
    { unit: '200ML', price: 120},
  ],

    image: '/images/woodpressed-oils/neem-oil.png',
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
     { unit: '1 kg', price: 1200 },    
    { unit: '500 gm', price: 620 },
    { unit: '250 gm', price: 320 },
  ],

    image: '/images/ghee/organic-ghee.png',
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
    { unit: '1 kg', price: 1100 },    
    { unit: '500 gm', price: 560 },
    { unit: '250 gm', price: 270 },
  ],

    image: '/images/ghee/buffalo-ghee.png',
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
    { unit: '1 kg', price: 1050 },
    { unit: '500 gm', price: 550 },
  ],

    image: '/images/butter/cow-butter.png',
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
    { unit: '1 kg', price: 800 },
    { unit: '500 gm', price: 400 },
  ],

    image: '/images/butter/buffalo-butter.png',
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
    { unit: '200gm', price: 120 },
  ],

    image: '/images/healthy-foods/honey_image.png',
    category: 'honey',
    rating: 4.8,
    reviewCount: 341,
    inStock: true,
    benefits: ['Raw & Unheated', 'Natural Enzymes', 'Immune Booster', 'Energy'],
    certification: 'Organic Certified',
  },

    {
    id: '19',
    name: 'Forest Raw Honey',
    description: 'Naturally sourced forest honey with a rich golden colour, authentic taste, and natural sweetness. A delicious choice for everyday use.',
    
    variants: [
    { unit: '1kg', price: 1500 },
  ],

    image: '/images/categories/image.png',
    category: 'honey',
    rating: 4.8,
    reviewCount: 341,
    inStock: true,
    benefits: [
    'Naturally Sourced',
    'Rich Natural Sweetness',
    'Authentic Forest Honey',
    'No Added Sweeteners'
  ],
    certification: 'Organic Certified',
  },

  {
    id: '20',
    name: 'Jaggery - Organic',
    description: 'Organically processed natural jaggery packed with minerals. A healthy alternative to refined sugar for daily consumption.',
  
      variants: [
    { unit: '1kg', price: 110},
    { unit: '500gm', price: 60 },
  ],

    image: '/images/healthy-foods/organic-jaggary.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Natural Sweetener', 'Iron Rich', 'Energy', 'Digestive Health'],
  },
  {
    id: '21',
    name: 'Natural Jaggery Powder- Organic',
    description: 'Organically processed natural jaggery powder packed with minerals. A healthy alternative to refined sugar for daily consumption.',
  
      variants: [
    { unit: '1kg', price: 110},
    { unit: '500gm', price: 60 },
  ],

    image: '/images/healthy-foods/jaggary-powder.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Iron Rich', 'Purifies blood', 'Increases Immunity', 'Instatnt Energy', 'Cleanses the respiratory track'],
  },

    {
    id: '22',
    name: 'Malnad Semi-Solid Jaggery - Organic',
    description: 'Organically processed natural jaggery packed with minerals. A healthy alternative to refined sugar for daily consumption.',
   
      variants: [
    { unit: '1kg', price: 100 },
    { unit: '500gm', price: 50 },     
  ],

    image: '/images/healthy-foods/malnad-jaggary.png',
    category: 'healthy-foods',
    rating: 4.5,
    reviewCount: 127,
    inStock: true,
    benefits: ['Natural Sweetener', 'Iron Rich', 'Energy', 'Digestive Health'],
  },

  {
    id: '23',
    name: 'Groundnut',
    description: 'Premium quality raw groundnuts rich in protein and healthy fats. Ideal for cooking, snacking, and oil extraction.',
    
      variants: [
    { unit: '1kg', price: 160 },
    { unit: '500gm', price: 80  },
  ],

    image: '/images/healthy-foods/groundnut.png',
    category: 'healthy-foods',
    rating: 4.6,
    reviewCount: 213,
    inStock: true,
    benefits: ['Nutrient Dense', 'Detox Support', 'Energy', 'Immunity Boost'],
    certification: 'Organic Certified',
  },

  {
    id: '24',
    name: 'Coconut',
    description: 'Fresh whole coconuts with natural goodness. Rich in nutrients, perfect for cooking, oil extraction, and daily use.',
    
      variants: [
    { unit: '1kg', price: 360 },
    { unit: '500gm', price: 200 },
    { unit: '200gm', price: 100 },
  ],

    image: '/images/healthy-foods/coconut.png',
    category: 'healthy-foods',
    rating: 4.7,
    reviewCount: 298,
    inStock: true,
    benefits: ['Stress Relief', 'Better Sleep', 'Adaptor', 'Mental Clarity'],
    certification: 'Organic Certified',
  },

  {
    id: '25',
    name: 'Turmeric Powder - Organic',
    description: 'Pure organic turmeric powder with high curcumin content. Anti-inflammatory superfood.',
   
      variants: [
    { unit: '200gm', price: 100 },
  ],

    image: '/images/healthy-foods/turmericpowder.png',
    category: 'healthy-foods',
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    benefits: ['Anti-inflammatory', 'Curcumin Rich', 'Immune Support', 'Joint Health'],
    certification: 'Organic Certified',
  },
    {
    id: '26',
    name: 'Pink Rock Salt',
    description:   'Naturally sourced Pink Rock Salt rich in essential minerals. Unrefined, chemical-free, and perfect for healthy everyday cooking.',
   
      variants: [
    { unit: '1kg', price: 90 },
    { unit: '500gm', price: 45 },
  ],

    image: '/images/healthy-foods/pinkrocksalt.png',
    category: 'healthy-foods',
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    benefits: ['Rich in Essential Minerals','Supports Hydration','Balances Electrolytes','No Additives or Chemicals'],
    certification: 'Organic Certified',
  },
 {
  id: '27',
  name: 'Badam',
  description: 'Premium-quality almonds with a naturally crunchy texture and mild, nutty flavour. A nutritious dry fruit packed with healthy fats, plant-based protein, and essential nutrients.',
  variants: [
    { unit: '1 kg', price: 1100 },
  ],
  image: '/images/dry-fruits/badam.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Rich in Vitamin E',
    'Contains Healthy Fats',
    'Provides Plant-Based Protein',
    'A Good Source of Dietary Fibre'
  ],
  certification: 'Organic Certified',
},

{
  id: '28',
  name: 'Pista',
  description: 'Delicious pistachios with a distinctive nutty flavour and satisfying crunch. Rich in plant-based protein, dietary fibre, healthy fats, and essential vitamins and minerals.',
  variants: [
    { unit: '1kg', price: 1800 },
    { unit: '500gm', price: 900 },
  ],
  image: '/images/dry-fruits/pista.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Rich in Plant-Based Protein',
    'Contains Dietary Fibre',
    'Provides Healthy Fats',
    'Source of Essential Vitamins and Minerals'
  ],
  certification: 'Organic Certified',
},

{
  id: '29',
  name: 'Cashew',
  description: 'Premium cashews with a naturally creamy texture and rich, buttery flavour. They provide plant-based protein, healthy fats, and important minerals for everyday nutrition.',
  variants: [
    { unit: '1 kg', price: 1200 },
  ],
  image: '/images/dry-fruits/cashew.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Source of Plant-Based Protein',
    'Contains Healthy Unsaturated Fats',
    'Rich in Copper',
    'Provides Magnesium for Everyday Nutrition'
  ],
  certification: 'Organic Certified',
},

{
  id: '30',
  name: 'resins',
  description: 'Naturally sweet dried grapes, also known as raisins, with a soft, chewy texture. A delicious snack that provides natural energy, dietary fibre, and essential minerals.',
  variants: [
    { unit: '1kg', price: 600 },
  ],
  image: '/images/dry-fruits/grapes.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Provides Natural Energy',
    'Contains Dietary Fibre',
    'Source of Potassium',
    'Naturally Sweet Snack'
  ],
  certification: 'Organic Certified',
},

{
  id: '31',
  name: 'walnut',
  description: 'Premium walnuts with a rich, earthy flavour and delicate crunch. They are especially valued for their plant-based omega-3 ALA, along with healthy fats, fibre, and essential nutrients.',
  variants: [
    { unit: '1kg', price: 1400 },
    { unit: '500gm', price: 700 },
  ],
  image: '/images/dry-fruits/walnut.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Contains Plant-Based Omega-3 ALA',
    'Rich in Healthy Fats',
    'Provides Plant-Based Protein',
    'Contains Antioxidant Compounds'
  ],
  certification: 'Organic Certified',
},

{
  id: '32',
  name: 'dry-dates',
  description: 'Naturally sweet dry dates with a rich flavour and satisfying chewy texture. They provide natural energy, dietary fibre, potassium, and other essential minerals.',
  variants: [
    { unit: '1kg', price: 500 },
    { unit: '500gm', price: 250 },
  ],
  image: '/images/dry-fruits/dry-dates.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Provides Natural Energy',
    'Contains Dietary Fibre',
    'Source of Potassium',
    'Naturally Sweet Without Added Sugar'
  ],
  certification: 'Organic Certified',
},

{
  id: '33',
  name: 'anjura',
  description: 'Naturally sweet dried figs with a unique, chewy texture and delicate flavour. A wholesome dry fruit that offers dietary fibre, natural sweetness, and essential minerals.',
  variants: [
    { unit: '1kg', price: 1300 },
    { unit: '500gm', price: 650 },
  ],
  image: '/images/dry-fruits/anjura.png',
  category: 'dry-fruits',
  rating: 4.8,
  reviewCount: 412,
  inStock: true,
  benefits: [
    'Rich in Dietary Fibre',
    'Contains Calcium',
    'Source of Potassium',
    'Naturally Sweet and Flavourful'
  ],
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
