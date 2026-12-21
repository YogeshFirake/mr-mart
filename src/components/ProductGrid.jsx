import ProductCard from "./ProductCard";

export default function ProductGrid({ products, cart, onAdd, onRemove }) {
  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-900">
          Best Sellers ({products.length})
        </h2>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 py-14 text-center">
          <p className="text-slate-500 text-sm">
            No matching groceries found. Try another search or category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              quantity={cart[item.id]?.qty || 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </section>
  );
}
