'use client';

import { motion } from 'motion/react';
import { Plus, ChevronRight, LayoutGrid, Smartphone, Sofa, Shirt, Utensils, Dumbbell, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import TopBar from '../components/TopBar';
import { apiService } from '../services/api';
import { Category } from '../services/api';

const ICON_MAP: Record<string, any> = {
  devices: Smartphone,
  chair: Sofa,
  apparel: Shirt,
  restaurant: Utensils,
  fitness_center: Dumbbell
};

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiService.getCategoriesWithProductCounts();
        setCategories(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load categories');
        console.error('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="pt-24 px-6 max-w-2xl mx-auto pb-40">
      <TopBar title="Inventory" showMenu={false} />

      {/* Editorial Header Section */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-10"
      >
        <h2 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface leading-tight">Categories</h2>
        <p className="text-on-surface-variant font-medium mt-1">Manage your product organization</p>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-primary" size={32} />
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-red-800 font-medium">Error: {error}</p>
        </div>
      )}

      {/* Categories List */}
      {!loading && categories.length > 0 && (
        <div className="space-y-4">
          {categories.map((category, i) => {
            const Icon = ICON_MAP[category.icon || 'devices'] || LayoutGrid;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button className="w-full bg-surface p-5 rounded-xl shadow-sm border border-outline/10 flex items-center justify-between group active:scale-[0.98] transition-all">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-primary transition-colors group-hover:bg-primary/10">
                      <Icon size={24} />
                    </div>
                    <div className="text-left">
                      <p className="font-headline font-bold text-lg text-on-surface">{category.name}</p>
                      <p className="text-sm font-medium text-on-surface-variant">{category.productCount || 0} Products</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-outline group-hover:text-on-surface transition-colors" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && categories.length === 0 && !error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-12"
        >
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-dashed border-primary/30 rounded-2xl p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <LayoutGrid size={40} className="text-primary/60" />
              </div>
            </div>
            <h3 className="font-headline font-bold text-xl text-on-surface mb-2">No Categories Yet</h3>
            <p className="text-on-surface-variant font-medium mb-6">Get started by creating your first product category to organize your inventory.</p>
            <div className="inline-flex items-center gap-2 text-sm text-primary font-semibold">
              <Plus size={18} />
              <span>Tap "Add Category" to create one</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Add Category Button */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-2xl px-6 z-40">
        <button className="w-full bg-on-surface text-surface py-4 rounded-xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <Plus size={24} />
          Add Category
        </button>
      </div>
    </div>
  );
}

