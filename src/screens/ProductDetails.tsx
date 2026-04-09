import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Warehouse, TrendingUp, MessageCircle, Edit3, Minus, Plus } from 'lucide-react';
import { apiService, Product } from '../services/api';
import { cn } from '../lib/utils';
import { useUser } from '../hooks/useUser';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoading: userLoading } = useUser();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!userLoading && !user) {
      navigate('/login');
      return;
    }
  }, [user, userLoading, navigate]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError('Product ID is missing');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await apiService.getProductById(Number(id));
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="rounded-3xl bg-surface p-8 shadow-lg text-center">
          <p className="text-on-surface font-semibold mb-4">{error || 'Product not found.'}</p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white"
          >
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const stockValue = Number(product.stock ?? 0);
  const priceValue = Number(product.price ?? 0);
  const stockStatus = stockValue === 0 ? 'Out of Stock' : stockValue <= 10 ? 'Low' : 'Healthy';
  const demandText = stockValue > 20 ? 'High' : stockValue > 5 ? 'Moderate' : 'Low';
  const productTags = [
    product.category || 'Uncategorized',
    product.is_active ? 'Active' : 'Inactive',
  ];

  if (userLoading) {
    return (
      <div className="bg-background text-on-surface font-sans min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="bg-background text-on-surface font-sans selection:bg-primary/30 min-h-screen">
      {/* Header / Hero Section */}
      <header className="relative w-full h-[397px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={product.image_url || 'https://via.placeholder.com/800x600?text=No+Image'} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />
        </div>
        
        {/* Top Navigation Icons */}
        <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-6 pt-12 z-10">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-white active:scale-95 transition-transform"
          >
            <ArrowLeft size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-white active:scale-95 transition-transform">
            <Edit size={20} />
          </button>
        </nav>
      </header>

      {/* Content Canvas */}
      <motion.main 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative -mt-10 min-h-screen bg-background rounded-t-[2.5rem] z-20 pb-40 px-6"
      >
        {/* Pull Handle Indicator */}
        <div className="flex justify-center py-4">
          <div className="w-12 h-1.5 bg-outline/20 rounded-full" />
        </div>

        {/* Product Identity */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-background border border-outline/10 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest rounded-full">
              {product.category || 'Uncategorized'}
            </span>
            <div className="w-1 h-1 rounded-full bg-outline" />
            <span className="text-on-surface-variant text-[11px] font-medium">ID: {product.id}</span>
          </div>
          <h1 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight leading-tight">
            {product.name}
          </h1>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-on-surface">${priceValue.toFixed(2)}</span>
            <span className="text-sm text-on-surface-variant line-through opacity-60">${(priceValue * 1.2).toFixed(2)}</span>
          </div>
        </div>

        {/* Inventory Control Bento Section */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          {/* Quantity Control */}
          <div className="col-span-2 bg-surface p-6 rounded-[2rem] flex items-center justify-between shadow-sm border border-outline/5">
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-on-surface-variant/60 uppercase tracking-widest">In Stock</p>
              <p className="text-2xl font-headline font-bold text-on-surface">{product.stock} units</p>
            </div>
            <div className="flex items-center bg-background rounded-full p-1.5 gap-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center bg-surface text-on-surface rounded-full shadow-sm active:scale-90 transition-transform"
              >
                <Minus size={20} />
              </button>
              <span className="text-xl font-bold text-on-surface min-w-[2ch] text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center bg-surface text-on-surface rounded-full shadow-sm active:scale-90 transition-transform"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Meta Details Grid */}
          <div className="bg-background border border-outline/10 p-5 rounded-[2rem] flex flex-col justify-between aspect-square">
            <Warehouse size={32} className="text-primary" />
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Status</p>
              <p className="text-sm font-semibold text-on-surface">{product.is_active ? 'Active' : 'Inactive'}</p>
            </div>
          </div>
          <div className="bg-background border border-outline/10 p-5 rounded-[2rem] flex flex-col justify-between aspect-square">
            <TrendingUp size={32} className="text-error" />
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Demand</p>
              <p className="text-sm font-semibold text-on-surface">{demandText}</p>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-10 space-y-4">
          <h3 className="text-[11px] font-bold text-on-surface-variant/60 uppercase tracking-widest">Product Description</h3>
          <p className="text-on-surface-variant leading-relaxed text-base">
            {product.description}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {productTags.map((tag) => (
            <span key={tag} className="px-4 py-2 bg-outline/10 rounded-full text-xs font-semibold text-on-surface">
              {tag}
            </span>
          ))}
        </div>
      </motion.main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-2xl px-6 pt-4 pb-10 flex flex-col gap-3 border-t border-outline/5">
        <Link 
          to="/share"
          className="w-full h-16 bg-primary text-white rounded-[1.5rem] flex items-center justify-center gap-3 font-bold text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-all"
        >
          <MessageCircle size={24} />
          Share to WhatsApp
        </Link>
        <button className="w-full h-14 bg-outline/10 text-on-surface rounded-[1.25rem] flex items-center justify-center gap-2 font-semibold text-base active:bg-outline/20 transition-colors">
          <Edit3 size={20} />
          Edit Details
        </button>
      </div>
    </div>
  );
}

