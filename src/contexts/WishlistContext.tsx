import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { supabase, type Product } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";

interface WishlistItem {
  id: string;
  product_id: string;
  product: Product;
}

interface WishlistContextValue {
  items: WishlistItem[];
  loading: boolean;
  totalItems: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("wishlists")
        .select("id, product_id, products(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      setItems(
        (data || []).map((row) => ({
          id: row.id,
          product_id: row.product_id,
          product: row.products as unknown as Product,
        }))
      );
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isInWishlist = useCallback(
    (productId: string) => items.some((i) => i.product_id === productId),
    [items]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (!user) return;
      const existing = items.find((i) => i.product_id === productId);
      if (existing) {
        const { error } = await supabase
          .from("wishlists")
          .delete()
          .eq("id", existing.id);
        if (!error) {
          setItems((prev) => prev.filter((i) => i.product_id !== productId));
        }
      } else {
        const { data, error } = await supabase
          .from("wishlists")
          .insert({ user_id: user.id, product_id: productId })
          .select("id, product_id, products(*)")
          .single();
        if (!error && data) {
          setItems((prev) => [
            {
              id: data.id,
              product_id: data.product_id,
              product: data.products as unknown as Product,
            },
            ...prev,
          ]);
        }
      }
    },
    [user, items]
  );

  return (
    <WishlistContext.Provider
      value={{
        items,
        loading,
        totalItems: items.length,
        isInWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
