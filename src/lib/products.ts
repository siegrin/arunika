
import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'the-dayang-kimono',
    name: 'The Dayang Kimono',
    type: 'Outerwear',
    price: 459000,
    image: '/The-Dayang-Kimono-Back.png',
    features: ['Eco-Dyed Cotton', 'Detachable Sleeves', 'Batik Accent'],
    story: 'Terinspirasi dari keanggunan Dayang Sumbi.',
    imageId: 'product1-jacket',
  },
  {
    id: 'the-boat-utility-jacket',
    name: 'The Boat Utility Jacket',
    type: 'Jacket/Vest',
    price: 529000,
    image: '/The-Boat_Utility-Jacket-Front.png',
    features: [
      'Multifunction: Jacket to Vest',
      'Organic Canvas',
      'Many Pockets',
    ],
    story: 'Kekuatan dan kegigihan Sangkuriang dalam satu jahitan.',
    imageId: 'product2-pants',
  },
  {
    id: 'the-forest-cargo',
    name: 'The Forest Cargo',
    type: 'Pants',
    price: 389000,
    image: '/The-Forest-Cargo-Pants.png',
    features: ['Upcycled Material', 'Detachable Length', 'Comfort Fit'],
    story: 'Menjelajahi hutan tempat pertemuan legendaris.',
    imageId: 'product3-dress',
  },
];
