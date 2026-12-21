import { CATEGORIES } from "../data/products";

export default function CategoryBar({ activeCategory, onSelectCategory }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <h2 className="text-lg font-bold text-slate-900 mb-3">Shop by Category</h2>
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap border transition-all shrink-0 ${
                isActive
                  ? "bg-brand text-white border-brand shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-brand/50"
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
