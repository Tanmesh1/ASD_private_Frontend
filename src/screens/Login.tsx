import { motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { LoginRequest } from '../types';
import { API_BASE_URL } from '../constants';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginRequest>({
    email: '',
    password: '',
    store_name: '',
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Login failed');
      }

      const data = await response.json();
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(data));
      // Login successful, redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* TopAppBar */}
      <header className="bg-background flex justify-between items-center px-8 py-4 w-full z-50">
        <div className="flex items-center gap-4">
          <Menu className="text-primary cursor-pointer" />
          <span className="text-2xl font-black tracking-tight text-on-surface font-headline">Atelier</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <button className="text-on-surface font-bold uppercase tracking-widest text-[10px] hover:bg-background transition-colors px-3 py-2 rounded-lg">Collections</button>
          <button className="text-on-surface font-bold uppercase tracking-widest text-[10px] hover:bg-background transition-colors px-3 py-2 rounded-lg">Directory</button>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row">
        {/* Visual Section */}
        <section className="hidden md:flex md:w-7/12 relative overflow-hidden bg-background min-h-[600px]">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Premium Retail Space" 
              className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply" 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 p-24 flex flex-col justify-end w-full max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary mb-4 font-bold">Curated Commerce</p>
            <h2 className="text-6xl font-extrabold text-on-surface tracking-tight leading-none mb-8">Elevate your digital inventory.</h2>
            <div className="w-24 h-1 bg-primary"></div>
          </div>
        </section>

        {/* Login Form Section */}
        <section className="w-full md:w-5/12 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-surface">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-sm"
          >
            <div className="mb-12">
              <h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2">Welcome Back</h1>
              <p className="text-on-surface-variant font-medium text-sm">Continue to your curated workspace.</p>
            </div>

            <form className="space-y-10" onSubmit={handleLogin}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              <div className="group">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 mb-1" htmlFor="store_name">Store Name</label>
                <input 
                  name="store_name"
                  value={formData.store_name}
                  onChange={handleInputChange}
                  className="block w-full border-0 border-b border-outline/40 bg-transparent py-2.5 px-0 text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none" 
                  id="store_name" 
                  placeholder="atelier-boutique" 
                  type="text" 
                  required
                />
              </div>

              <div className="group">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 mb-1" htmlFor="email">Email Address</label>
                <input 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full border-0 border-b border-outline/40 bg-transparent py-2.5 px-0 text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none" 
                  id="email" 
                  placeholder="curator@atelier.com" 
                  type="email" 
                  required
                />
              </div>

              <div className="group">
                <div className="flex justify-between items-end mb-1">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60" htmlFor="password">Password</label>
                  <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-primary-dark transition-colors">Forgot?</button>
                </div>
                <input 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="block w-full border-0 border-b border-outline/40 bg-transparent py-2.5 px-0 text-on-surface placeholder:text-outline focus:ring-0 focus:border-primary transition-all outline-none" 
                  id="password" 
                  placeholder="••••••••" 
                  type="password" 
                  required
                />
              </div>

              <div className="pt-6">
                <button 
                  className="w-full bg-primary text-white py-4 px-6 rounded-lg font-bold tracking-tight text-sm hover:bg-primary-dark transition-all active:scale-95 shadow-sm relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed" 
                  type="submit"
                  disabled={isLoading}
                >
                  <span className="relative z-10">{isLoading ? 'Logging in...' : 'Login'}</span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </button>
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-on-surface-variant">
                  New to the atelier? 
                  <Link to="/register" className="text-primary font-bold underline decoration-outline/30 underline-offset-4 hover:decoration-primary transition-all ml-1">Create an account</Link>
                </p>
              </div>
            </form>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

