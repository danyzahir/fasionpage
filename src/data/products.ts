import type { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Tan Solid Laptop Backpack',
    category: 'Backpacks',
    price: 149.00,
    originalPrice: 185.00,
    discountPercent: 15,
    rating: 5,
    reviewCount: 2,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: true,
    isNew: true,
    badge: '15% OFF',
    sku: 'PM-BP-101',
    description: 'A stylish and durable tan solid laptop backpack with dedicated padded compartments, ergonomic back support, water-resistant canvas fabric, and multiple organizer pockets ideal for daily commute and business travel.',
    details: [
      'Fits up to 15.6 inch laptop',
      'Premium water-resistant vegan leather & canvas',
      'Dual zipper compartments with anti-theft pocket',
      'Padded breathable mesh shoulder straps'
    ],
    colors: ['Tan', 'Brown', 'Dark Grey', 'Black'],
    sizes: ['Standard (25L)', 'Large (32L)'],
    stock: 18,
    tags: ['Backpack', 'Travel', 'Laptop Bag', 'Accessories']
  },
  {
    id: 'prod-2',
    name: 'Brown Solid Biker Jacket',
    category: 'Jackets',
    price: 110.00,
    originalPrice: 120.00,
    discountPercent: 8,
    rating: 4,
    reviewCount: 1,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80'
    ],
    isFeatured: false,
    isNew: true,
    sku: 'PM-JK-204',
    description: 'Rugged classic brown leather biker jacket engineered with supple full-grain finish, asymmetrical front zipper closure, lapel collar with snap buttons, and soft interior quilted lining.',
    details: [
      'Outer: 100% Genuine Lambskin Leather',
      'Lining: Viscose Quilted Fabric',
      'Zipper: Premium YKK Metallic Hardware',
      'Fit: Modern Slim Fit'
    ],
    colors: ['Vintage Brown', 'Matte Black', 'Dark Cognac'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 12,
    tags: ['Leather', 'Jacket', 'Biker', 'Men']
  },
  {
    id: 'prod-3',
    name: 'Men Brown Solid Mid-Top Boots',
    category: 'Casual Shoes',
    price: 115.00,
    originalPrice: 135.00,
    discountPercent: 15,
    rating: 5,
    reviewCount: 1,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80'
    ],
    isBestSelling: true,
    sku: 'PM-SH-308',
    description: 'Crafted mid-top leather casual boot with durable lugged outsole, cushioned memory foam insole, reinforced stitching, and vintage burnished toe finish.',
    details: [
      'Handcrafted genuine nubuck leather upper',
      'Slip-resistant rubber tread outsole',
      'Lace-up front with rust-proof metal eyelets',
      'Comfort arch support for all-day wear'
    ],
    colors: ['Rustic Brown', 'Tan Leather', 'Deep Charcoal'],
    sizes: ['40 EU', '41 EU', '42 EU', '43 EU', '44 EU'],
    stock: 9,
    tags: ['Boots', 'Shoes', 'Footwear', 'Casual']
  },
  {
    id: 'prod-4',
    name: 'Petite Olive Green Solid Top',
    category: 'Dresses & Tops',
    price: 49.00,
    originalPrice: 65.00,
    discountPercent: 24,
    rating: 4,
    reviewCount: 1,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80'
    ],
    isTopRated: true,
    sku: 'PM-TP-402',
    description: 'Elegant olive green short-sleeve top designed with relaxed fit drape, breathable linen-cotton blend fabric, crew neckline, and clean minimal hem line.',
    details: [
      '60% Linen, 40% Cotton lightweight weave',
      'Moisture-wicking and ultra breathable',
      'Pre-shrunk fabric care',
      'Machine washable gentle cycle'
    ],
    colors: ['Olive Green', 'Cream Beige', 'Dusty Rose'],
    sizes: ['XS', 'S', 'M', 'L'],
    stock: 25,
    tags: ['Women', 'Top', 'Casual', 'Linen']
  },
  {
    id: 'prod-5',
    name: 'Brown Solid Laptop Messenger Bag',
    category: 'Handbags & Bags',
    price: 99.00,
    originalPrice: 120.00,
    discountPercent: 18,
    rating: 4,
    reviewCount: 1,
    isFeatured: true,
    badge: '18% OFF',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-MB-510',
    description: 'Classic professional leather messenger laptop bag featuring vintage brass buckles, detachable padded shoulder strap, magnetic snap locks, and tablet sleeve.',
    details: [
      'Genuine full-grain cowhide leather',
      'Padded slot for up to 14-inch laptops',
      'Brass hardware & heavy duty zippers',
      'Multiple interior card and pen holders'
    ],
    colors: ['Dark Brown', 'Vintage Saddle', 'Black'],
    sizes: ['One Size'],
    stock: 7,
    tags: ['Messenger', 'Laptop Bag', 'Business', 'Leather']
  },
  {
    id: 'prod-6',
    name: 'Black Analogue Digital Watch',
    category: 'Watches',
    price: 1599.00,
    originalPrice: 1899.00,
    discountPercent: 15,
    rating: 5,
    reviewCount: 3,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80'
    ],
    isTopRated: true,
    sku: 'PM-WT-601',
    description: 'Precision chronograph timepiece with dual analogue-digital display, stainless steel tactical casing, sapphire crystal scratch-resistant glass, and 100m water resistance.',
    details: [
      'Japanese Quartz Movement with backlight',
      'Matte black PVD stainless steel case',
      '22mm durable silicone sports strap',
      'Stopwatch, dual time zone, & alarm function'
    ],
    colors: ['Matte Black', 'Tactical Olive', 'Gunmetal Gray'],
    sizes: ['44mm Case'],
    stock: 5,
    tags: ['Watch', 'Luxury', 'Digital', 'Analogue']
  },
  {
    id: 'prod-7',
    name: 'Men Navy Printed Round Neck T-Shirt',
    category: 'T-Shirts',
    price: 50.00,
    originalPrice: 65.00,
    discountPercent: 23,
    rating: 4,
    reviewCount: 1,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80'
    ],
    isBestSelling: true,
    sku: 'PM-TS-705',
    description: 'Comfortable premium combed cotton graphic t-shirt in deep navy featuring modern geometric print design, ribbed crew collar, and breathable soft texture.',
    details: [
      '100% Organic Pima Cotton (180 GSM)',
      'High-density screen print design',
      'Reinforced shoulder seam tape',
      'Tagless neck comfort'
    ],
    colors: ['Deep Navy', 'Heather Gray', 'Pure White'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 30,
    tags: ['T-Shirt', 'Men', 'Casual', 'Graphic']
  },
  {
    id: 'prod-8',
    name: 'Brown Self Design Shoulder Bag',
    category: 'Handbags & Bags',
    price: 78.00,
    originalPrice: 95.00,
    discountPercent: 17,
    rating: 4,
    reviewCount: 1,
    isFeatured: true,
    badge: 'FEATURED',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-HB-812',
    description: 'Chic structured women shoulder bag with embossed geometric self-pattern, gold-tone hardware accent, dual top carrying handles, and spacious zippered main chamber.',
    details: [
      'Textured faux leather with satin inner lining',
      'Gold electroplated metallic studs and zipper',
      'Includes removable crossbody strap',
      'Base metal feet for protection'
    ],
    colors: ['Warm Brown', 'Burgundy Red', 'Beige Gold'],
    sizes: ['Medium'],
    stock: 14,
    tags: ['Handbag', 'Women', 'Fashion', 'Shoulder Bag']
  },
  {
    id: 'prod-9',
    name: 'Brown Q Explorist HR Leather Smartwatch',
    category: 'Watches',
    price: 1699.00,
    originalPrice: 2000.00,
    discountPercent: 15,
    rating: 4,
    reviewCount: 1,
    badge: '15% OFF',
    isNew: true,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-SM-909',
    description: 'Next-gen hybrid smartwatch featuring real leather strap, heart rate tracking, continuous GPS navigation, smartphone notifications, and customizable AMOLED watch faces.',
    details: [
      '1.3-inch Full Color AMOLED Display',
      'Heart Rate Sensor, SpO2, and Sleep Monitor',
      'Quick release 22mm genuine leather band',
      'Up to 7 days battery life on single charge'
    ],
    colors: ['Cognac Brown', 'Dark Espresso', 'Silver Dial'],
    sizes: ['45mm'],
    stock: 6,
    tags: ['Smartwatch', 'Fitness', 'Leather', 'Tech']
  },
  {
    id: 'prod-10',
    name: 'Brown Solid Leather Belt',
    category: 'Belts',
    price: 15.00,
    originalPrice: 18.00,
    discountPercent: 17,
    rating: 4,
    reviewCount: 1,
    badge: '17% OFF',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-BL-1001',
    description: 'Timeless men solid leather dress belt crafted from 100% full-grain leather with polished silver alloy single-prong pin buckle and double stitch trim.',
    details: [
      '38mm standard width',
      '100% Genuine Full Grain Italian Leather',
      'Nickel-free alloy buckle',
      'Beveled hand-painted edges'
    ],
    colors: ['Rich Brown', 'Classic Black', 'Tan'],
    sizes: ['32', '34', '36', '38', '40'],
    stock: 40,
    tags: ['Belt', 'Accessories', 'Men', 'Leather']
  },
  {
    id: 'prod-11',
    name: 'Women Luxury Tote Bag',
    category: 'Handbags & Bags',
    price: 189.00,
    originalPrice: 220.00,
    discountPercent: 14,
    rating: 5,
    reviewCount: 8,
    badge: 'HOT',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-TB-1100',
    description: 'Spacious fashion tote bag in smooth mustard tan finish. Ideal for office work and weekend outings.',
    details: [
      'Padded divider compartment',
      'Premium zipper closure',
      'Double handle straps'
    ],
    colors: ['Tan Mustard', 'Emerald Green', 'Black'],
    sizes: ['Large'],
    stock: 11,
    tags: ['Handbag', 'Tote', 'Women']
  },
  {
    id: 'prod-12',
    name: 'Vintage Aviator Sunglasses',
    category: 'Accessories',
    price: 35.00,
    originalPrice: 45.00,
    discountPercent: 22,
    rating: 5,
    reviewCount: 12,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    ],
    sku: 'PM-SG-1200',
    description: 'Polarized gold metallic frame aviator sunglasses with UV400 protective gradient lenses.',
    details: [
      '100% UV400 Lens Protection',
      'Lightweight titanium frame',
      'Includes hard protective case'
    ],
    colors: ['Gold / Brown', 'Black / Dark Smoke'],
    sizes: ['Standard'],
    stock: 22,
    tags: ['Sunglasses', 'Accessories']
  }
];

export const CATEGORIES_WITH_COUNTS = [
  { name: 'Backpacks', count: 18, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80' },
  { name: 'Jackets', count: 12, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80' },
  { name: 'Casual Shoes', count: 24, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80' },
  { name: 'Dresses & Tops', count: 31, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80' },
  { name: 'Handbags & Bags', count: 19, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80' },
  { name: 'Watches', count: 15, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80' },
  { name: 'T-Shirts', count: 42, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80' },
  { name: 'Belts', count: 16, image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=400&q=80' }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Alexander Wright',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: 'July 14, 2026',
    comment: 'Exceptional craftsmanship and leather quality! The stitching is precise and it looks even better in person than on screen.'
  },
  {
    id: 'rev-2',
    author: 'Sophia Martinez',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: 'June 29, 2026',
    comment: 'Super fast delivery, packed with care. The item arrived in perfect condition and fits true to size.'
  }
];

export const MOCK_BLOGS = [
  {
    id: 'blog-1',
    title: 'The Ultimate Guide to Modern Men Fashion Trends 2026',
    category: 'Fashion Advice',
    date: 'July 20, 2026',
    author: 'David Miller',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    summary: 'Explore the key wardrobe essentials and luxury leather accessories taking center stage this summer season.'
  },
  {
    id: 'blog-2',
    title: 'How to Care for Genuine Leather Bags & Jackets',
    category: 'Care Guide',
    date: 'July 12, 2026',
    author: 'Emma Watson',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    summary: 'Extend the lifespan of your leather boots, backpacks, and messenger bags with these pro maintenance tips.'
  },
  {
    id: 'blog-3',
    title: 'Top 5 Luxury Timepieces Worth Investing In',
    category: 'Watches',
    date: 'June 30, 2026',
    author: 'Marcus Vance',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    summary: 'Discover the heritage analogue and hybrid smartwatches blending timeless elegance with cutting-edge tech.'
  }
];
