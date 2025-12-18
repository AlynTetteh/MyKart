import { useMemo, useState } from 'react';
import { ShoppingBasket } from 'lucide-react';
import { CartProvider, useCart } from './cart/CartContext';
import { products } from './data/products';
import { formatMoney } from './utils/money';
import { CategoryPills } from './components/CategoryPills';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';

function AppShell() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { itemCount, subtotal } = useCart();

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(unique).sort()];
  }, []);

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (category === 'All' ? true : p.category === category))
      .filter((p) => {
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      });
  }, [query, category]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-600 text-white">
              <ShoppingBasket className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-bold text-slate-900">myKart</div>
              <div className="text-xs text-slate-500">Fresh groceries • dummy demo</div>
            </div>
          </div>

          <div className="flex-1" />

          <div className="hidden w-full max-w-md items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm md:flex">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories…"
              className="w-full bg-transparent text-sm outline-none"
            />
            <kbd className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-500">/</kbd>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            <span>Cart</span>
            <span className="rounded-xl bg-white/10 px-2 py-1 text-xs">
              {itemCount}
            </span>
            <span className="hidden text-xs text-white/80 sm:inline">
              {formatMoney(subtotal)}
            </span>
          </button>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-3 md:hidden">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Groceries delivered fast</h1>
            <p className="text-slate-600">
              Browse a curated dummy catalog and add items to your cart.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <span className="font-semibold">Demo mode:</span> checkout is simulated.
          </div>
        </div>

        <CategoryPills
          categories={categories}
          active={category}
          onChange={setCategory}
        />

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
            No matches. Try a different search.
          </div>
        ) : null}
      </main>

      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500">
          myKart is a dummy Instacart-style app built for demo purposes.
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
