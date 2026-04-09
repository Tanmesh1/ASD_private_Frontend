import { motion } from 'motion/react';
import { X, Camera, Settings, ChevronDown, Upload, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useState, useRef, useEffect } from 'react';
import { apiService, Category } from '../services/api';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  stock: string;
  category_id: string;
}

export default function AddProduct() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [skuTracking, setSkuTracking] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
  });

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await apiService.getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (saveAndAddAnother = false) => {
    if (!formData.name || !formData.price || !formData.stock || !formData.category_id) {
      setError('Please fill in all required fields');
      return;
    }

    if (!selectedImage) {
      setError('Please select a product image');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const submitFormData = new FormData();
      submitFormData.append('name', formData.name);
      submitFormData.append('description', formData.description || '');
      submitFormData.append('price', formData.price);
      submitFormData.append('stock', formData.stock);
      submitFormData.append('category_id', formData.category_id);
      submitFormData.append('is_active', 'true');
      submitFormData.append('file', selectedImage);

      await apiService.createProduct(submitFormData);

      if (saveAndAddAnother) {
        // Reset form
        setFormData({
          name: '',
          description: '',
          price: '',
          stock: '',
          category_id: '',
        });
        setSelectedImage(null);
        setImagePreview(null);
        setError(null);
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background font-sans text-on-surface antialiased min-h-screen">
      {/* Top Navigation */}
      <header className="bg-white/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-sm shadow-black/5">
        <div className="flex items-center justify-between px-6 h-16 w-full">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="text-on-surface-variant hover:bg-background rounded-full transition-colors p-2 active:scale-95"
            >
              <X size={24} />
            </button>
            <h1 className="font-headline font-bold text-2xl tracking-tight text-on-surface">Add Product</h1>
          </div>
          <button className="font-semibold text-[13px] text-primary px-4 py-2 hover:bg-primary/5 rounded-full transition-all">
            Help
          </button>
        </div>
      </header>

      <main className="pt-24 pb-48 px-6 max-w-lg mx-auto">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Image Upload */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="group relative w-full aspect-square rounded-3xl overflow-hidden bg-surface mb-12 flex items-center justify-center border-2 border-dashed border-outline/30 hover:border-primary/50 transition-colors cursor-pointer"
          onClick={handleImageClick}
        >
          {imagePreview ? (
            <div className="relative w-full h-full">
              <img
                src={imagePreview}
                alt="Product preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="bg-white/90 rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload size={24} className="text-primary" />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-background flex items-center justify-center text-on-surface-variant group-hover:scale-110 transition-transform duration-300">
                <Camera size={40} />
              </div>
              <p className="text-sm font-medium text-on-surface-variant">Add Product Image</p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
        </motion.div>

        {/* Form Section */}
        <div className="space-y-10">
          {/* Product Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Product Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              type="text"
              className="w-full bg-surface border-none rounded-xl h-16 px-6 text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline"
              placeholder="e.g. Minimalist Oak Chair"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full bg-surface border-none rounded-xl h-24 px-6 py-4 text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline resize-none"
              placeholder="Describe your product..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Price */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Price *</label>
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant font-medium">$</span>
                <input
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full bg-surface border-none rounded-xl h-16 pl-10 pr-6 text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Quantity *</label>
              <input
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                type="number"
                min="0"
                className="w-full bg-surface border-none rounded-xl h-16 px-6 text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-outline"
                placeholder="0"
                required
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Category *</label>
              <button className="text-xs font-bold text-primary uppercase tracking-widest hover:underline">+ Create New</button>
            </div>
            <div className="relative group">
              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleInputChange}
                className="w-full appearance-none bg-surface border-none rounded-xl h-16 px-6 text-lg font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                required
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant" />
            </div>
          </div>

          {/* Advanced Specs */}
          <div className="p-6 bg-surface rounded-3xl space-y-4">
            <div className="flex items-center gap-3 text-on-surface-variant">
              <Settings size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Additional Details</span>
            </div>
            <div className="h-[1px] bg-outline/10 w-full" />
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">SKU Tracking</span>
                <button
                  onClick={() => setSkuTracking(!skuTracking)}
                  className={cn(
                    "w-12 h-7 rounded-full p-1 flex transition-colors duration-200",
                    skuTracking ? "bg-primary justify-end" : "bg-outline/20 justify-start"
                  )}
                >
                  <motion.div
                    layout
                    className="w-5 h-5 bg-white rounded-full shadow-sm"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Sticky Actions */}
      <footer className="fixed bottom-0 left-0 w-full p-6 bg-white/90 backdrop-blur-2xl z-50 border-t border-outline/5">
        <div className="max-w-lg mx-auto flex flex-col gap-3">
          <button
            onClick={() => handleSubmit(false)}
            disabled={loading}
            className="w-full bg-primary text-white h-16 rounded-xl font-bold text-base shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Product'}
          </button>
          <button
            onClick={() => handleSubmit(true)}
            disabled={loading}
            className="w-full border-2 border-outline/10 text-on-surface-variant h-14 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform hover:bg-surface transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save & Add Another
          </button>
        </div>
      </footer>
    </div>
  );
}
