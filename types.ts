
export type Screen = 'home' | 'catalog' | 'cart' | 'checkout';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  size?: string;
  color?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
