export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  price: string;
  description: string;
  image: File | string | null;
}
