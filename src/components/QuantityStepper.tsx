import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({
  qty,
  onChange,
}: {
  qty: number;
  onChange: (nextQty: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-2 py-1">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        className="grid h-8 w-8 place-items-center rounded-xl hover:bg-slate-50"
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <div className="min-w-6 text-center text-sm font-semibold tabular-nums">
        {qty}
      </div>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        className="grid h-8 w-8 place-items-center rounded-xl hover:bg-slate-50"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
