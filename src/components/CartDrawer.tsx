import clsx from 'clsx';
import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useCart } from '../cart/CartContext';
import { formatMoney } from '../utils/money';
import { QuantityStepper } from './QuantityStepper';

function calcFees(subtotal: number) {
  const service = Math.max(2, subtotal * 0.05);
  const delivery = subtotal > 35 ? 0 : 3.99;
  const tax = subtotal * 0.075;
  const total = subtotal + service + delivery + tax;
  return { service, delivery, tax, total };
}

function OrderSuccess({ orderId }: { orderId: string }) {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
      <div className="text-sm font-semibold text-emerald-900">Order placed!</div>
      <div className="mt-1 text-sm text-emerald-800">
        Thanks for trying myKart. Your demo order id is{' '}
        <span className="font-mono font-semibold">{orderId}</span>.
      </div>
      <div className="mt-2 text-xs text-emerald-700">
        This is a dummy checkout — no payment was processed.
      </div>
    </div>
  );
}

export function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const fees = useMemo(() => calcFees(subtotal), [subtotal]);

  async function placeOrder() {
    if (items.length === 0) return;
    setPlacing(true);
    setOrderId(null);
    // fake latency
    await new Promise((r) => setTimeout(r, 650));
    const id = `MK-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
    setOrderId(id);
    clear();
    setPlacing(false);
  }

  return (
    <div
      className={clsx(
        'fixed inset-0 z-40',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div
        className={clsx(
          'absolute inset-0 bg-slate-900/40 transition-opacity',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />

      <aside
        className={clsx(
          'absolute right-0 top-0 h-full w-full max-w-md border-l border-slate-200 bg-white shadow-xl transition-transform',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
          <div>
            <div className="text-lg font-bold text-slate-900">Your cart</div>
            <div className="text-xs text-slate-500">
              Free delivery over $35 (demo rule)
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-2xl hover:bg-slate-50"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex h-[calc(100%-72px)] flex-col">
          <div className="flex-1 overflow-auto p-4">
            {orderId ? (
              <div className="mb-4">
                <OrderSuccess orderId={orderId} />
              </div>
            ) : null}

            {items.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
                Your cart is empty. Add something tasty.
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((i) => (
                  <div
                    key={i.product.id}
                    className="rounded-3xl border border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900">
                          {i.product.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {i.product.brand} • {i.product.unit}
                        </div>
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {formatMoney(i.qty * i.product.price)}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        qty={i.qty}
                        onChange={(q) => setQty(i.product.id, q)}
                      />
                      <button
                        type="button"
                        onClick={() => remove(i.product.id)}
                        className="text-sm font-semibold text-rose-600 hover:text-rose-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 p-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Service fee</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(items.length ? fees.service : 0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Delivery</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(items.length ? fees.delivery : 0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Estimated tax</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(items.length ? fees.tax : 0)}
                </span>
              </div>

              <div className="my-2 h-px bg-slate-200" />

              <div className="flex items-center justify-between text-base">
                <span className="font-bold text-slate-900">Total</span>
                <span className="font-bold text-slate-900">
                  {formatMoney(items.length ? fees.total : 0)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => clear()}
                disabled={items.length === 0 || placing}
                className="w-1/3 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => void placeOrder()}
                disabled={items.length === 0 || placing}
                className="w-2/3 rounded-2xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {placing ? 'Placing order…' : 'Checkout (demo)'}
              </button>
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Tip: your cart persists in localStorage.
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
