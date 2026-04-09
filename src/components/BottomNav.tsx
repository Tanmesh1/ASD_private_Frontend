import { NavLink } from 'react-router-dom';
import { Home, Package, LayoutGrid, User } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BottomNav() {
  const navItems = [
    { to: '/dashboard', icon: Home, label: 'Home' },
    { to: '/products', icon: Package, label: 'Products' },
    { to: '/categories', icon: LayoutGrid, label: 'Categories' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-outline/10 px-4 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.04)] rounded-t-3xl">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center px-4 py-2 transition-all duration-200",
                isActive ? "text-primary" : "text-on-surface-variant/60 hover:text-primary/70"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-1 font-headline">
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
