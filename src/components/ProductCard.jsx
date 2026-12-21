import { Plus, Minus } from "lucide-react";

export default function ProductCard({ product, quantity, onAdd, onRemove }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-col hover:shadow-md transition-shadow">
      <div className="relative mb-3 overflow-hidden rounded-xl bg-slate-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {product.tag && (
          <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-sm">
            {product.tag}
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <span className="text-xs font-medium text-slate-500">
          {product.weight}
        </span>
        <h3 className="text-sm font-semibold text-slate-900 mt-0.5 line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold text-slate-900">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through">
                ₹{product.mrp}
              </span>
            )}
          </div>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(product)}
              className="border border-brand text-brand hover:bg-brand hover:text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center bg-brand text-white rounded-lg overflow-hidden">
              <button
                onClick={() => onRemove(product.id)}
                className="p-1.5 hover:bg-brand-dark transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-bold">{quantity}</span>
              <button
                onClick={() => onAdd(product)}
                className="p-1.5 hover:bg-brand-dark transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
