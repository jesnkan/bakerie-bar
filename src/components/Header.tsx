import { Search, User, ShoppingCart } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#F5EFE7] px-6 py-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-2xl lg:text-3xl font-bold text-[#5D4E37]">
          Cravory
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[#5D4E37]">
          <a href="#" className="hover:text-[#8B7355] transition-colors font-medium">Home</a>
          <a href="#" className="hover:text-[#8B7355] transition-colors font-medium">Categories</a>
          <a href="#" className="hover:text-[#8B7355] transition-colors font-medium">About Us</a>
          <a href="#" className="hover:text-[#8B7355] transition-colors font-medium">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-[#E8DFD0] rounded-full transition-colors">
            <Search className="w-5 h-5 text-[#5D4E37]" />
          </button>
          <button className="p-2 hover:bg-[#E8DFD0] rounded-full transition-colors">
            <User className="w-5 h-5 text-[#5D4E37]" />
          </button>
          <button className="p-2 hover:bg-[#E8DFD0] rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-[#5D4E37]" />
            <span className="absolute -top-1 -right-1 bg-[#5D4E37] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
