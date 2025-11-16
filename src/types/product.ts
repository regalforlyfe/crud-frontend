export interface Product {
  id: number;
  name: string | null;
  description: string | null;
  price: number | string | null;
}

export interface ProductRequest {
  name: string;
  description: string;
  price: string;
}
