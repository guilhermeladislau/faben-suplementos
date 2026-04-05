export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  badge?: string;
  brand?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
