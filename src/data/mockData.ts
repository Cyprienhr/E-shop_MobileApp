export type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
  category: 'Popular' | 'Chair' | 'Table' | 'Armchair' | 'Bed' | 'Lamp';
  description?: string;
};

export const categories: Product['category'][] = [
  'Popular',
  'Chair',
  'Table',
  'Armchair',
  'Bed',
  'Lamp',
];

export const products: Product[] = [
  {
    id: 'lamp-1',
    title: 'Black Simple Lamp',
    price: 12,
    image: 'https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Lamp',
    description:
      'Minimal lamp with modern style suitable for living room and bedroom.',
  },
  {
    id: 'stand-1',
    title: 'Minimal Stand',
    price: 25,
    image: 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Popular',
    description:
      'Minimal Stand is made of by natural wood. The design that is very simple and minimal.',
  },
  {
    id: 'chair-1',
    title: 'Coffee Chair',
    price: 20,
    image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Chair',
    description: 'Comfortable coffee chair for modern home style.',
  },
  {
    id: 'desk-1',
    title: 'Simple Desk',
    price: 50,
    image: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Table',
    description: 'Simple desk with compact storage and elegant shape.',
  },
  {
    id: 'table-1',
    title: 'Coffee Table',
    price: 50,
    image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Table',
    description: 'Round coffee table with clean minimal look.',
  },
];
