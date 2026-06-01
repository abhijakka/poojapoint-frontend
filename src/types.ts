export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  highlights: string[];
  specifications: Record<string, string>;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isDealOfTheDay?: boolean;
  dealDiscount?: string;
  recentFind?: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface OrderAddress {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  address: OrderAddress;
  date: string;
  paymentMethod: string;
}
