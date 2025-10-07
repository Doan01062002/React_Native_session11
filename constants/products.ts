export type Product = {
  id: string;
  name: string;
  price: number;
  image: any;
  description: string;
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Modern Chair',
    price: 150,
    image: { uri: 'https://mabustudio.com/wp-content/uploads/2020/01/chup-trai-quan-ao-1-scaled.jpg' },
    description:
      'A very comfortable and modern chair for your living room. Made with high-quality materials, it provides both style and comfort.',
  },
  {
    id: '2',
    name: 'Minimalist Lamp',
    price: 80,
    image: { uri: 'https://mabustudio.com/wp-content/uploads/2020/01/chup-trai-quan-ao-1-scaled.jpg' },
    description: 'A clean and simple lamp to brighten your room with minimalist design.',
  },
  {
    id: '3',
    name: 'Wooden Desk',
    price: 300,
    image: { uri: 'https://mabustudio.com/wp-content/uploads/2020/01/chup-trai-quan-ao-1-scaled.jpg' },
    description: 'Sturdy wooden desk with a natural finish. Great for home offices and studios.',
  },
  {
    id: '4',
    name: 'Scented Candle',
    price: 25,
    image: { uri: 'https://mabustudio.com/wp-content/uploads/2020/01/chup-trai-quan-ao-1-scaled.jpg' },
    description: 'Aromatic candle with long-lasting scent to relax and refresh your space.',
  },
];
