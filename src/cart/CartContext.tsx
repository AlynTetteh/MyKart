import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type { ReactNode } from 'react';
import type { Product } from '../data/products';

export type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  itemsById: Record<string, CartItem>;
};

type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'setQty'; productId: string; qty: number }
  | { type: 'remove'; productId: string }
  | { type: 'clear' };

const STORAGE_KEY = 'mykart.cart.v1';

function clampQty(qty: number) {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(0, Math.min(99, Math.round(qty)));
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add': {
      const existing = state.itemsById[action.product.id];
      const nextQty = clampQty((existing?.qty ?? 0) + 1);
      return {
        itemsById: {
          ...state.itemsById,
          [action.product.id]: { product: action.product, qty: nextQty },
        },
      };
    }
    case 'setQty': {
      const qty = clampQty(action.qty);
      if (qty <= 0) {
        const next = { ...state.itemsById };
        delete next[action.productId];
        return { itemsById: next };
      }
      const existing = state.itemsById[action.productId];
      if (!existing) return state;
      return {
        itemsById: {
          ...state.itemsById,
          [action.productId]: { ...existing, qty },
        },
      };
    }
    case 'remove': {
      const next = { ...state.itemsById };
      delete next[action.productId];
      return { itemsById: next };
    }
    case 'clear': {
      return { itemsById: {} };
    }
    default:
      return state;
  }
}

function loadInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { itemsById: {} };
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed || typeof parsed !== 'object' || !parsed.itemsById) {
      return { itemsById: {} };
    }
    return parsed;
  } catch {
    return { itemsById: {} };
  }
}

type CartContextValue = {
  items: CartItem[];
  itemsById: Record<string, CartItem>;
  itemCount: number;
  subtotal: number;
  add(product: Product): void;
  setQty(productId: string, qty: number): void;
  remove(productId: string): void;
  clear(): void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const items = useMemo(() => Object.values(state.itemsById), [state.itemsById]);
  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items],
  );
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.qty * i.product.price, 0),
    [items],
  );

  const value: CartContextValue = useMemo(
    () => ({
      items,
      itemsById: state.itemsById,
      itemCount,
      subtotal,
      add: (product) => dispatch({ type: 'add', product }),
      setQty: (productId, qty) => dispatch({ type: 'setQty', productId, qty }),
      remove: (productId) => dispatch({ type: 'remove', productId }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items, state.itemsById, itemCount, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
