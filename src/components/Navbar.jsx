import { MapPin, Search, ShoppingCart, ChevronDown } from "lucide-react";
import { LOCATIONS } from "../data/products";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  cartCount,
  onOpenCart,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 shrink-0">
          <a href="#" className="flex items-center gap-2">
            <span className="bg-brand text-white font-black text-lg px-2.5 py-1 rounded-lg tracking-tight">
              MR
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              MART
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1.5 text-sm text-slate-600 border-l border-slate-200 pl-5">
            <MapPin className="w-4 h-4 text-brand shrink-0" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer pr-1"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex-1 max-w-xl relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search milk, rice, fresh fruits..."
            className="w-full bg-slate-100 border border-transparent focus:bg-white focus:border-brand rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 transition-colors focus:outline-none"
          />
        </div>

        <button
          onClick={onOpenCart}
          className="flex items-center gap-2.5 bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors shrink-0"
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">My Cart</span>
          <span className="bg-white text-brand text-xs font-bold px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
