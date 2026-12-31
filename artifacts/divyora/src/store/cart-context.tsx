import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { storeApi, type StoreCart } from "./api";

type CartContextValue = {
  cart: StoreCart | null;
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  add: (productId: number, quantity?: number) => Promise<void>;
  update: (key: string, quantity: number) => Promise<void>;
  remove: (key: string) => Promise<void>;
};
const CartContext = createContext<CartContextValue | null>(null);

export function StoreCartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<StoreCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    try { setError(""); setCart(await storeApi.getCart()); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to connect to the store."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  const add = useCallback(async (id: number, quantity = 1) => { setError(""); setCart(await storeApi.addItem(id, quantity)); }, []);
  const update = useCallback(async (key: string, quantity: number) => { setError(""); setCart(await storeApi.updateItem(key, quantity)); }, []);
  const remove = useCallback(async (key: string) => { setError(""); setCart(await storeApi.removeItem(key)); }, []);
  const value = useMemo(() => ({ cart, loading, error, refresh, add, update, remove }), [cart, loading, error, refresh, add, update, remove]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useStoreCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useStoreCart must be used inside StoreCartProvider");
  return value;
}
