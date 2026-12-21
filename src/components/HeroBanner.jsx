import { ArrowRight, Clock } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-700 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-lg space-y-4 z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-emerald-100">
            <Clock className="w-3.5 h-3.5" />
            <span>Delivery in 25–30 minutes</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
            Fresh Groceries, <br />
            <span className="text-emerald-300">Everyday Low Prices.</span>
          </h1>

          <p className="text-emerald-100 text-sm md:text-base">
            Order farm-fresh fruits, dairy, Indrayani rice, and daily essentials
            straight to your doorstep.
          </p>

          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-white text-emerald-900 hover:bg-emerald-50 font-bold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Shop Now
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="hidden md:block relative z-10">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80"
            alt="Fresh Grocery Basket"
            className="w-80 h-60 object-cover rounded-2xl shadow-2xl border-4 border-white/20"
          />
        </div>
      </div>
    </section>
  );
}
