import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, MousePointer2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import { apiService, Category, Product } from '../services/api';
import { cn } from '../lib/utils';
import { useUser } from '../hooks/useUser';

const filterOptions = [
  { label: 'All Products', value: 'all' },
  { label: 'Categories', value: 'categories' },
  { label: 'In Stock', value: 'inStock' },
  { label: 'Low Stock', value: 'lowStock' },
] as const;

type FilterOption = (typeof filterOptions)[number]['value'];

export default function ProductList() {
  const navigate = useNavigate();
  const { user, isLoading: userLoading } = useUser();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lowStockThreshold = 10;

  useEffect(() => {
    if (!userLoading && !user) {
      navigate('/login');
      return;
    }
  }, [user, userLoading, navigate]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await apiService.getCategories();
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await apiService.getProducts(
          searchTerm.trim() || undefined,
          selectedCategoryId ?? undefined,
          100,
        );
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [searchTerm, selectedCategoryId]);

  const filteredProducts = useMemo(() => {
    if (selectedFilter === 'inStock') {
      return products.filter((product) => product.stock > 0);
    }

    if (selectedFilter === 'lowStock') {
      return products.filter((product) => product.stock <= lowStockThreshold);
    }

    return products;
  }, [products, selectedFilter]);

  if (userLoading) {
    return (
      <div className="pt-20 px-4 max-w-lg mx-auto pb-32">
        <TopBar title="Atelier" showMenu={true} showSearch={false} />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  const selectedCategory = categories.find((category) => category.id === selectedCategoryId);
  const productCountText = selectedFilter === 'categories' && selectedCategory ? `${selectedCategory.name}` : 'Products';

  return (
    <div className="pt-20 px-4 max-w-lg mx-auto pb-32">
      <TopBar title="Atelier" showMenu={true} showSearch={false} />

      {/* Search Section */}
      <div className="mb-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={20} className="text-on-surface-variant/60" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="block w-full pl-11 pr-4 py-4 bg-surface border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/50"
            placeholder="Search products..."
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6">
        {filterOptions.map((filter) => (
          <button
            key={filter.value}
            onClick={() => {
              setSelectedFilter(filter.value);
              if (filter.value !== 'categories') {
                setSelectedCategoryId(null);
              }
            }}
            className={cn(
              'flex-shrink-0 px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-sm',
              selectedFilter === filter.value
                ? 'bg-primary text-white'
                : 'bg-surface text-on-surface-variant hover:bg-outline/10',
            )}
          >
            {filter.value === 'inStock' && <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 mr-2" />}
            {filter.value === 'lowStock' && <span className="inline-block w-2 h-2 rounded-full bg-red-600 mr-2" />}
            {filter.label}
          </button>
        ))}
      </div>

      {selectedFilter === 'categories' && categories.length > 0 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategoryId(category.id)}
              className={cn(
                'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm',
                selectedCategoryId === category.id
                  ? 'bg-primary text-white'
                  : 'bg-surface text-on-surface-variant hover:bg-outline/10',
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-xl bg-red-50 border border-red-100 text-red-700 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* Product Cards List */}
      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-32 bg-surface rounded-xl animate-pulse" />
          ))
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-xl bg-surface p-6 text-center text-on-surface-variant">
            No products found.
          </div>
        ) : (
          filteredProducts.map((product, i) => {
            const stockValue = Number(product.stock ?? 0);
            const priceValue = Number(product.price ?? 0);
            const isLowStock = stockValue <= lowStockThreshold;
            const productStatus = isLowStock ? 'Low' : 'Healthy';

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/products/${product.id}`}
                  className="relative group bg-surface p-4 rounded-xl flex items-center gap-4 transition-all hover:-translate-y-0.5 border border-transparent shadow-sm"
                >
                  <div
                    className={cn(
                      'absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-full',
                      isLowStock ? 'bg-red-600' : 'bg-emerald-600',
                    )}
                  />

                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-background flex-shrink-0">
                    <img
                      src={product.image_url || 'https://via.placeholder.com/160?text=No+Image'}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                      {product.category || 'Uncategorized'}
                    </p>
                    <h3 className="font-headline font-bold text-lg text-on-surface leading-tight truncate">
                      {product.name}
                    </h3>
                    <p className="text-primary font-semibold">${priceValue.toFixed(2)}</p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-tighter',
                        isLowStock ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800',
                      )}
                    >
                      {productStatus}
                    </span>
                    <MousePointer2 size={14} className="text-on-surface-variant/30" />
                  </div>
                </Link>
              </motion.div>
            );
          })
        )}
      </div>

      {/* FAB */}
      <Link
        to="/products/add"
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-transform z-50"
      >
        <Plus size={32} />
      </Link>
    </div>
  );
}

