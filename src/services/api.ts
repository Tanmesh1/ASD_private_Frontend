const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  totalCategories: number;
}

export interface Product {
  id: number;
  store_id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string | null;
  is_active: boolean;
  category_id: number;
  category: string;
}

export interface Category {
  id: number;
  store_id: number;
  name: string;
  productCount?: number;
  icon?: string;
}

export interface RawProduct extends Omit<Product, 'price' | 'stock'> {
  price: number | string;
  stock: number | string;
}

function normalizeProduct(raw: RawProduct): Product {
  return {
    ...raw,
    price: typeof raw.price === 'string' ? Number(raw.price) : raw.price,
    stock: typeof raw.stock === 'string' ? Number(raw.stock) : raw.stock,
  };
}

interface ProductListResponse {
  products: RawProduct[];
}

class ApiService {
  private getStoreIdHeader(): Record<string, string> {
    if (typeof window === 'undefined') {
      return {};
    }

    try {
      const rawUser = localStorage.getItem('user');
      if (!rawUser) {
        return {};
      }
      const parsedUser = JSON.parse(rawUser) as { store_id?: number };
      if (parsedUser?.store_id) {
        return { 'X-Store-Id': String(parsedUser.store_id) };
      }
    } catch {
      return {};
    }

    return {};
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getStoreIdHeader(),
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    return response.json();
  }

  async getProducts(query?: string, category_id?: number, limit: number = 100): Promise<Product[]> {
    const params = new URLSearchParams();

    if (query) {
      params.append('query', query);
    }
    if (category_id) {
      params.append('category_id', String(category_id));
    }
    params.append('limit', String(limit));

    const data = await this.request<ProductListResponse>(`/products?${params.toString()}`);
    return data.products.map(normalizeProduct);
  }

  async getProductById(productId: number): Promise<Product> {
    const product = await this.request<RawProduct>(`/products/${productId}`);
    return normalizeProduct(product);
  }

  async getDashboardStats(): Promise<DashboardStats> {
    const [totalProducts, lowStockCount, totalCategories] = await Promise.all([
      this.request<number>('/products/count'),
      this.request<number>('/products/low-stock'),
      this.request<number>('/categories/count'),
    ]);

    return {
      totalProducts,
      lowStockCount,
      totalCategories,
    };
  }

  async getLowStockProducts(limit: number = 5): Promise<Product[]> {
    const products = await this.request<RawProduct[]>(`/products?limit=${limit}`);
    return products.map(normalizeProduct);
  }

  async createProduct(formData: FormData): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/with-image`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Failed to create product: ${response.statusText}`);
    }

    const result = await response.json();
    return normalizeProduct(result);
  }

  async getCategories(): Promise<Category[]> {
    return this.request<Category[]>('/categories');
  }

  async getCategoriesWithProductCounts(): Promise<Category[]> {
    const categories = await this.getCategories();
    const allProducts = await this.getProducts(undefined, undefined, 100);
    
    return categories.map(category => {
      const productCount = allProducts.filter(p => p.category_id === category.id).length;
      return {
        ...category,
        productCount,
        icon: this.getCategoryIcon(category.name),
      };
    });
  }

  private getCategoryIcon(categoryName: string): string {
    const name = categoryName.toLowerCase();
    if (name.includes('electric') || name.includes('device') || name.includes('electron')) return 'devices';
    if (name.includes('furniture') || name.includes('chair') || name.includes('sofa')) return 'chair';
    if (name.includes('apparel') || name.includes('clothing') || name.includes('shirt')) return 'apparel';
    if (name.includes('food') || name.includes('restaurant') || name.includes('beverage')) return 'restaurant';
    if (name.includes('sport') || name.includes('fitness') || name.includes('gym')) return 'fitness_center';
    return 'devices'; // default icon
  }
}

export const apiService = new ApiService();