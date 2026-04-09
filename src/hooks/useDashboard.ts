import { useState, useEffect } from 'react';
import { apiService, DashboardStats, Product } from '../services/api';

export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    lowStockCount: 0,
    totalCategories: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const refresh = () => {
    fetchStats();
  };

  return { stats, loading, error, refresh };
}

export function useLowStockProducts(limit: number = 5) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getLowStockProducts(limit);
      // Filter for low stock products (assuming low stock is <= 10)
      const lowStockProducts = data.filter(product => product.stock <= 10);
      setProducts(lowStockProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch low stock products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [limit]);

  return { products, loading, error };
}