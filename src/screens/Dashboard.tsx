import { motion } from 'motion/react';
import { Plus, Share2, AlertTriangle, LayoutGrid, BarChart3, ArrowRight, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import { useDashboardStats, useLowStockProducts } from '../hooks/useDashboard';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { stats, loading: statsLoading, error: statsError, refresh } = useDashboardStats();
  const { products: lowStockProducts, loading: productsLoading } = useLowStockProducts(5);

  const handleRefresh = () => {
    refresh();
  };

  return (
    <div className="pt-20 px-6 space-y-8">
      <TopBar />

      {/* Error Banner */}
      {statsError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-error/10 border border-error/20 rounded-xl p-4 flex items-start gap-3"
        >
          <AlertTriangle size={20} className="text-error flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-error text-sm">Failed to load dashboard data</p>
            <p className="text-error/80 text-xs mt-1">{statsError}</p>
          </div>
        </motion.div>
      )}

      {/* Greeting */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4"
      >
        <p className="text-on-surface-variant font-medium text-xs tracking-widest uppercase">WELCOME BACK</p>
        <h2 className="font-headline font-extrabold text-3xl text-on-surface mt-1">Good morning, Tanmesh</h2>
      </motion.section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-2 bg-surface p-6 rounded-[2rem] shadow-sm flex items-center justify-between border border-outline/10"
        >
          <div>
            <p className="text-on-surface-variant text-sm font-medium">Total Products</p>
            {statsLoading ? (
              <div className="h-8 bg-gray-200 rounded animate-pulse mt-1 w-16"></div>
            ) : statsError ? (
              <p className="text-error text-xs mt-1">Unable to load</p>
            ) : (
              <p className="text-3xl font-headline font-bold text-on-surface mt-1">{stats.totalProducts.toLocaleString()}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-background rounded-2xl flex items-center justify-center text-primary">
              <BarChart3 size={24} />
            </div>
            <button
              onClick={handleRefresh}
              className="w-8 h-8 bg-background rounded-lg flex items-center justify-center text-primary hover:bg-primary/10 transition-colors"
              disabled={statsLoading}
            >
              <RefreshCw size={16} className={cn("transition-transform", statsLoading && "animate-spin")} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-surface p-6 rounded-[2rem] shadow-sm border border-outline/10"
        >
          <div className="flex justify-between items-start mb-2">
            <AlertTriangle size={20} className="text-error" />
            <span className="bg-error/10 text-error text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Urgent</span>
          </div>
          <p className="text-on-surface-variant text-sm font-medium">Low Stock</p>
          {statsLoading ? (
            <div className="h-6 bg-gray-200 rounded animate-pulse mt-1 w-8"></div>
          ) : statsError ? (
            <p className="text-error text-xs mt-1">Unable to load</p>
          ) : (
            <p className="text-2xl font-headline font-bold text-error mt-1">{stats.lowStockCount}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-surface p-6 rounded-[2rem] shadow-sm border border-outline/10"
        >
          <div className="flex justify-between items-start mb-2">
            <LayoutGrid size={20} className="text-primary" />
          </div>
          <p className="text-on-surface-variant text-sm font-medium">Categories</p>
          {statsLoading ? (
            <div className="h-6 bg-gray-200 rounded animate-pulse mt-1 w-6"></div>
          ) : statsError ? (
            <p className="text-error text-xs mt-1">Unable to load</p>
          ) : (
            <p className="text-2xl font-headline font-bold text-on-surface mt-1">{stats.totalCategories}</p>
          )}
        </motion.div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <h3 className="font-headline font-bold text-lg px-1">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
          <Link to="/products/add" className="bg-surface p-5 rounded-[1.5rem] border border-outline/10 flex flex-col items-center justify-center text-center space-y-3 active:scale-95 transition-transform duration-200">
            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary">
              <Plus size={24} />
            </div>
            <span className="font-semibold text-sm text-on-surface">Add Product</span>
          </Link>
          <Link to="/share" className="bg-primary p-5 rounded-[1.5rem] flex flex-col items-center justify-center text-center space-y-3 active:scale-95 transition-transform duration-200">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
              <Share2 size={20} />
            </div>
            <span className="font-semibold text-sm text-white">Share Catalog</span>
          </Link>
        </div>
      </section>

      {/* Low Stock Alerts */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-headline font-bold text-lg">Low Stock Alerts</h3>
          <Link to="/products" className="text-primary font-semibold text-sm">View All</Link>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-6 px-6 no-scrollbar">
          {productsLoading ? (
            // Skeleton loading for low stock products
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="min-w-[280px] bg-surface p-4 rounded-[1.5rem] shadow-sm border border-outline/10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-xl animate-pulse"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-20"></div>
                  </div>
                </div>
              </div>
            ))
          ) : lowStockProducts.length === 0 ? (
            <div className="flex-1 text-center py-8">
              <p className="text-on-surface-variant">No low stock products</p>
            </div>
          ) : (
            lowStockProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="min-w-[280px] bg-surface p-4 rounded-[1.5rem] shadow-sm flex items-center gap-4 border border-outline/10 relative overflow-hidden"
              >
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-error rounded-r-full" />
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-gray-200 flex items-center justify-center">
                    <BarChart3 size={24} className="text-gray-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-on-surface truncate">{product.name}</h4>
                  <p className="text-xs text-on-surface-variant mb-2">{product.stock} units left</p>
                  <button className="bg-error text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest active:scale-95 transition-transform">
                    Restock
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* Monthly Movement Chart - Keeping as placeholder for now */}
      <section className="bg-background border border-outline/10 rounded-[2rem] p-6 space-y-4">
        <h3 className="font-headline font-bold text-lg">Monthly Movement</h3>
        <div className="flex items-end justify-between h-32 px-2">
          {[40, 60, 100, 80, 50].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className={cn(
                "w-8 rounded-t-lg",
                height === 100 ? "bg-primary" : "bg-primary/20"
              )}
            />
          ))}
        </div>
        <p className="text-center text-xs text-on-surface-variant font-medium">
          Outbound stock increased by 12% this week
        </p>
      </section>

      {/* FAB */}
      <Link
        to="/products/add"
        className="fixed bottom-24 right-6 w-14 h-14 bg-on-surface text-surface rounded-2xl shadow-xl flex items-center justify-center z-50 active:scale-90 transition-transform duration-200"
      >
        <Plus size={32} />
      </Link>
    </div>
  );
}

