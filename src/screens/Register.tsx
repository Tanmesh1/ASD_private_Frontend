import { motion } from 'motion/react';
import { Package2, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { RegisterRequest } from '../types';
import { API_BASE_URL } from '../constants';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterRequest>({
    name: '',
    email: '',
    password: '',
    store_name: '',
    whatsapp_phone: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Registration failed');
      }

      const data = await response.json();
      // Registration successful, navigate to login
      navigate('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen flex flex-col font-sans">
      <header className="w-full top-0 sticky bg-white flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto z-50">
        <div className="flex items-center gap-2">
          <Package2 className="text-primary" />
          <span className="text-xl font-black tracking-tighter text-primary font-headline">ATELIER</span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <button className="text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant hover:opacity-80 transition-opacity">Explore</button>
          <button className="text-[10px] uppercase tracking-widest font-semibold text-primary flex flex-col items-center">
            Register
            <div className="w-1 h-1 bg-primary rounded-full mt-1" />
          </button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Editorial Context */}
          <section className="lg:col-span-5 hidden lg:block space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl font-extrabold tracking-tight leading-none text-on-surface">
                Curate your <br/> <span className="text-primary">Presence.</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-sm leading-relaxed">
                Join the world's most exclusive digital atelier. Transform your inventory into a curated experience.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                alt="Atelier Lifestyle" 
                className="absolute inset-0 w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="uppercase text-[10px] tracking-[0.2em] mb-2 opacity-80 font-headline">Collection 2024</p>
                <h3 className="text-2xl font-bold italic">"Design is the silent ambassador of your brand."</h3>
              </div>
            </div>
          </section>

          {/* Right Side: Registration Form */}
          <section className="lg:col-span-7 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-lg bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_12px_40px_rgba(20,27,43,0.06)] relative"
            >
              <div className="mb-12">
                <h2 className="text-3xl font-bold tracking-tight mb-2">Create Account</h2>
                <p className="text-on-surface-variant font-medium">Enter your details to begin the journey.</p>
              </div>

              <form className="space-y-8" onSubmit={handleRegister}>
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant/60 px-1">Full Name</label>
                    <input 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-0 border-b border-outline/40 focus:ring-0 focus:border-primary text-on-surface py-3 px-1 transition-all duration-300 placeholder:text-outline" 
                      placeholder="Johnathan Doe" 
                      type="text" 
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant/60 px-1">Store Name</label>
                    <input 
                      name="store_name"
                      value={formData.store_name}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-0 border-b border-outline/40 focus:ring-0 focus:border-primary text-on-surface py-3 px-1 transition-all duration-300 placeholder:text-outline" 
                      placeholder="The Curator's Attic" 
                      type="text" 
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant/60 px-1">Email Address</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-0 border-b border-outline/40 focus:ring-0 focus:border-primary text-on-surface py-3 px-1 transition-all duration-300 placeholder:text-outline" 
                    placeholder="curator@atelier.com" 
                    type="email" 
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant/60 px-1">WhatsApp Number</label>
                  <div className="flex items-center">
                    <span className="text-on-surface-variant/60 mr-2">+</span>
                    <input 
                      name="whatsapp_phone"
                      value={formData.whatsapp_phone}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border-0 border-b border-outline/40 focus:ring-0 focus:border-primary text-on-surface py-3 px-1 transition-all duration-300 placeholder:text-outline" 
                      placeholder="1 555 0123" 
                      type="tel" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-widest font-semibold text-on-surface-variant/60 px-1">Password</label>
                  <input 
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border-0 border-b border-outline/40 focus:ring-0 focus:border-primary text-on-surface py-3 px-1 transition-all duration-300 placeholder:text-outline" 
                    placeholder="••••••••••••" 
                    type="password" 
                    required
                  />
                </div>

                <div className="pt-8">
                  <button 
                    className="w-full bg-primary text-white py-5 rounded-xl font-bold tracking-tight hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-primary/20 group disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                    {!isLoading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                </div>
              </form>

              <div className="mt-12 text-center">
                <p className="text-on-surface-variant text-sm">
                  Already have an account? 
                  <Link to="/login" className="text-on-surface font-bold ml-1 hover:underline">Sign In</Link>
                </p>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}

