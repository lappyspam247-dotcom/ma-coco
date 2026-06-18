import { MenuItem, LocationStore, Review, GalleryItem } from './types';

export const SIGNATURE_ITEMS: MenuItem[] = [
  {
    id: 'ferrero-shake',
    name: 'Ferrero Rich Hazelnut Shake',
    category: 'Chocolate loaded',
    description: 'Rich chocolate-hazelnut gianduja slow-churned with whole Italian Ferrero Rocher pralines and roasted hazelnut crumble.',
    price: 240,
    rating: 4.9,
    calorieText: '100% Premium Calories',
    ingredients: ['Ferrero Rocher', 'Hazelnut Praline', 'Rich Dairy Cream', 'Cocoa Butter Swirl'],
    imageUrl: '/src/assets/images/hero_ma_shakes_1781753379498.jpg', // can also leverage the gorgeous group hero
    tag: 'Best Seller',
    stats: { sweetness: 4, thickness: 5, crunchiness: 4 }
  },
  {
    id: 'chocolate-lava',
    name: 'Chocolate Lava Volcano',
    category: 'Chocolate loaded',
    description: 'Deep, dark molten cocoa cream folded with fresh-baked triple-chocolate fudge brownie blocks and premium dark chocolate drizzle.',
    price: 220,
    rating: 4.8,
    calorieText: 'Double Fudge Infused',
    ingredients: ['72% Belgian Cocoa', 'Fudge Brownie Blocks', 'Molten Lava Ganache', 'Whipped Dairy Gelato'],
    imageUrl: '/src/assets/images/shake_chocolate_lava_1781753392020.jpg',
    tag: 'Our Masterpiece',
    stats: { sweetness: 5, thickness: 5, crunchiness: 2 }
  },
  {
    id: 'kitkat-shake',
    name: 'KitKat Wafer Crunch',
    category: 'Chocolate loaded',
    description: 'Crispy, crunchy chocolate wafer chunks blended raw into our cold-pounded vanilla cream base, layered with a shell of milk chocolate.',
    price: 210,
    rating: 4.7,
    calorieText: 'Crunch Loaded',
    ingredients: ['KitKat Wafers', 'Milk Chocolate Shell', 'Condensed Sweet Cream', 'Malt Crisp'],
    imageUrl: '/src/assets/images/hero_ma_shakes_1781753379498.jpg',
    tag: 'Classic Favourite',
    stats: { sweetness: 4, thickness: 4, crunchiness: 5 }
  },
  {
    id: 'lotus-biscoff',
    name: 'Lotus Speculoos Dream',
    category: 'Indulgence',
    description: 'Caramelized Belgian speculoos cookie butter mixed slow-churn style with crushed Lotus biscuits, creating a smooth, spiced caramel texture.',
    price: 235,
    rating: 4.9,
    calorieText: 'Caramelized Bliss',
    ingredients: ['Lotus Biscoff Spread', 'Speculoos Biscuit Crumbles', 'White Caramel Ribbon', 'Vanilla Bean base'],
    imageUrl: '/src/assets/images/shake_lotus_biscoff_1781753407972.jpg',
    tag: 'Influencer Choice',
    stats: { sweetness: 4, thickness: 5, crunchiness: 3 }
  },
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun Premium Fusion',
    category: 'Classic & Fusion',
    description: 'A luxurious fusion of soft, cardamom-scented master-crafted baby gulab jamun balls, combined with rich, thickened pistacio rabdi cream.',
    price: 225,
    rating: 4.9,
    calorieText: 'Royal Desi Fusion',
    ingredients: ['Baby Gulab Jamun', 'Cardamom', 'Pistachios & Almonds', 'Chilled Rabdi Base'],
    imageUrl: '/src/assets/images/shake_lotus_biscoff_1781753407972.jpg', // sweet rich textures
    tag: 'Signature Fusion',
    stats: { sweetness: 5, thickness: 4, crunchiness: 2 }
  },
  {
    id: 'mango-special',
    name: 'Royal Alphonso Velvet',
    category: 'Fruit specials',
    description: 'Fresh hand-picked Devgad Alphonso mango pulp churned dense with heavy white cream and premium roasted almond silver slivers.',
    price: 215,
    rating: 4.8,
    calorieText: '100% Real Devgad Mango',
    ingredients: ['Alphonso Mango Pulp', 'Toasted Almond Flakes', 'Double Thick Cream', 'Saffron Strands'],
    imageUrl: '/src/assets/images/shake_chocolate_lava_1781753392020.jpg', // rich golden notes
    tag: 'Seasonal Special',
    stats: { sweetness: 4, thickness: 5, crunchiness: 2 }
  }
];

export const OUTLETS: LocationStore[] = [
  {
    city: 'Mumbai',
    address: 'Carter Road Promenade, Bandra West, Mumbai — 400050',
    phone: '+91 98765 43210',
    timing: '11:00 AM — 2:00 AM (Late Night Craving Hotspot)',
    coordinates: { x: 25, y: 70 },
    isMain: true
  },
  {
    city: 'Ahmedabad',
    address: 'CG Road, Opp. Municipal Market, Ahmedabad — 380009',
    phone: '+91 98765 43211',
    timing: '11:00 AM — 1:00 AM',
    coordinates: { x: 32, y: 56 }
  },
  {
    city: 'Delhi NCR',
    address: 'DLF CyberHub, Food Court level, Gurugram — 122002',
    phone: '+91 98765 43212',
    timing: '10:00 AM — 1:00 AM',
    coordinates: { x: 45, y: 35 }
  },
  {
    city: 'Bangalore',
    address: '100 Feet Road, Indiranagar, Bengaluru — 560038',
    phone: '+91 98765 43213',
    timing: '11:00 AM — Midnight',
    coordinates: { x: 38, y: 88 }
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Riya Sharma',
    city: 'Mumbai',
    rating: 5,
    text: 'MA serves one of the richest thick shakes I’ve ever tried in India. The Lotus Speculoos shake is sheer perfection — so thick it is basically a premium gourmet dessert in a glass!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    shakeChoice: 'Lotus Speculoos Dream'
  },
  {
    id: 'r2',
    author: 'Kabir Mehta',
    city: 'Delhi',
    rating: 5,
    text: 'Unbelievably rich and creamy. Unlike regular watery milkshakes, the Chocolate Lava Shake is an absolute heavyweight. The brownie pieces stay crunchy, and the taste is out of this world.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    shakeChoice: 'Chocolate Lava Volcano'
  },
  {
    id: 'r3',
    author: 'Ananya Iyer',
    city: 'Bangalore',
    rating: 5,
    text: 'The Gulab Jamun Fusion is a mind-blowing combo! Cardamom, rabdi and whole chunks of Gulab Jamun in a chilled shake. Absolute festive vibe! Will definitely order again.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    shakeChoice: 'Gulab Jamun Premium Fusion'
  },
  {
    id: 'r4',
    author: 'Dhruv Solanki',
    city: 'Ahmedabad',
    rating: 5,
    text: 'Finally an authentic thick shake brand that maintains elite standards! The Ferrero Rich Hazelnut has become my default late-night treat. Highly recommend visiting their physical outlets!',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    shakeChoice: 'Ferrero Rich Hazelnut Shake'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Gourmet Loaded Brownie Batter Churn',
    category: 'Behind The Scenes',
    imageUrl: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'square'
  },
  {
    id: 'g2',
    title: 'Rich Caramelspeculoos Drizzle Art',
    category: 'Artisanal Preparation',
    imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'tall'
  },
  {
    id: 'g3',
    title: 'The Signature Golden Hour Pour',
    category: 'Cafe Vibe',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'wide'
  },
  {
    id: 'g4',
    title: 'Ferrero Chocolate Shell Swirl',
    category: 'Signature Detail',
    imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'square'
  },
  {
    id: 'g5',
    title: 'Alphonso Mango Pulp Infusion',
    category: 'Fresh Selection',
    imageUrl: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'wide'
  },
  {
    id: 'g6',
    title: 'Insta-Worthy Customer Smiles',
    category: 'Vibrant Moments',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    aspectRatio: 'tall'
  }
];
