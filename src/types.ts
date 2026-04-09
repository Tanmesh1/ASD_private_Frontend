export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  sku: string;
  image: string;
  status: 'Healthy' | 'Low' | 'Out of Stock';
  location?: string;
  demand?: string;
  description?: string;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  productCount: number;
  icon: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  store_name: string;
  whatsapp_phone?: string;
}

export interface RegisterResponse {
  merchant_id: number;
  merchant_name: string;
  store_id: number;
  store_name: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  store_name: string;
}

export interface LoginResponse {
  merchant_id: number;
  merchant_name: string;
  store_id: number;
  store_name: string;
}
