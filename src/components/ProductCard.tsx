import { Sparkles } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../cart/CartContext';
import { formatMoney } from '../utils/money';
import { QuantityStepper } from './QuantityStepper';

export function ProductCard({ product }: { product: Product }) {
  const { itemsById, add, setQty } = useCart();
  const inCart = itemsById[product.id];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className={`h-24 bg-gradient-to-br ${product.color}`} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">
              {product.name}
            </div>
            <div className="text-xs text-slate-500">{product.brand}</div>
          </div>

          {product.badge ? (
            <div className="inline-flex items-center gap-1 rounded-2xl bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" />
              {product.badge}
            </div>
          ) : null}
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="text-base font-bold text-slate-900">
              {formatMoney(product.price)}
            </div>
            <div className="text-xs text-slate-500">{product.unit}</div>
          </div>

          {inCart ? (
            <QuantityStepper
              qty={inCart.qty}
              onChange={(q) => setQty(product.id, q)}
            />
          ) : (
            <button
              type="button"
              onClick={() => add(product)}
              className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Add
            </button>
          )}
        </div>

        <div className="mt-3 text-xs text-slate-500">
          Category: <span className="font-medium text-slate-700">{product.category}</span>
        </div>
      </div>
    </div>
  );
}
