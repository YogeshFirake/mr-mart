import { X, Plus, Minus, ShoppingBag } from "lucide-react";

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onAdd,
  onRemove,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const deliveryFee = subtotal > 0 && subtotal < 299 ? 25 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShoppingBag className="w-5 h-5 text-brand" />
            <span>Your Basket</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Your cart is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border-b border-slate-100 pb-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-800 truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {item.weight} · ₹{item.price}
                  </p>
                </div>
                <div className="flex items-center bg-slate-100 rounded-lg">
                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-1.5 text-slate-600 hover:text-brand"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2 text-xs font-bold">{item.qty}</span>
                  <button
                    onClick={() => onAdd(item)}
                    className="p-1.5 text-slate-600 hover:text-brand"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-slate-200 p-5 space-y-3 bg-slate-50">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Item Total</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-600">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
              <span>Grand Total</span>
              <span>₹{total}</span>
            </div>
            <button
              onClick={() => alert(`Order placed! Total: ₹${total}`)}
              className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-3 rounded-xl transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
