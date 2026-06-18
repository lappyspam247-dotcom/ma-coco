/**
 * Types representing the data structures of the MA Thick Shakes website.
 */

export interface MenuItem {
  id: string;
  name: string;
  category: 'Chocolate loaded' | 'Classic & Fusion' | 'Fruit specials' | 'Indulgence';
  description: string;
  price: number;
  rating: number;
  calorieText: string;
  ingredients: string[];
  imageUrl: string;
  tag?: string;
  stats?: {
    sweetness: number; // 1-5
    thickness: number; // 1-5
    crunchiness: number; // 0-5
  };
}

export interface LocationStore {
  city: string;
  address: string;
  phone: string;
  timing: string;
  coordinates: { x: number; y: number }; // Relative percentage for interactive map pin
  isMain?: boolean;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  text: string;
  avatarUrl: string;
  shakeChoice: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  aspectRatio: 'wide' | 'tall' | 'square';
}
