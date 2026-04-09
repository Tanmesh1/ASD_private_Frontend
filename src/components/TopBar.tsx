import { Menu, Search, Bell, Inventory } from 'lucide-react';

interface TopBarProps {
  title?: string;
  showMenu?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
}

export default function TopBar({ 
  title = 'Atelier', 
  showMenu = true, 
  showSearch = true, 
  showNotifications = true 
}: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-black/5 flex items-center justify-between px-6 h-16">
      <div className="flex items-center gap-4">
        {showMenu && (
          <button className="p-2 text-on-surface-variant hover:bg-background rounded-full transition-colors">
            <Menu size={24} />
          </button>
        )}
        <h1 className="font-headline font-black text-primary tracking-tight text-2xl">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        {showSearch && (
          <button className="p-2 text-on-surface-variant hover:bg-background rounded-full transition-colors">
            <Search size={24} />
          </button>
        )}
        {showNotifications && (
          <button className="p-2 text-on-surface-variant hover:bg-background rounded-full transition-colors relative">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white" />
          </button>
        )}
      </div>
    </header>
  );
}
