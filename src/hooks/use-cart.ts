import { useState, useEffect } from "react";
import type { CartItem } from "../lib/supabase";

const CART_STORAGE_KEY = "shoesstore_cart";
const CART_UPDATE_EVENT = "cartUpdated";

// Helper to dispatch custom event
const dispatchCartUpdate = () => {
  window.dispatchEvent(new Event(CART_UPDATE_EVENT));
};

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage
  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          return parsedCart.filter(
            (item) =>
              item.product &&
              item.product.id &&
              item.size &&
              item.quantity > 0
          );
        }
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
      localStorage.removeItem(CART_STORAGE_KEY);
    }
    return [];
  };

  // Save cart to localStorage
  const saveCart = (cartItems: CartItem[]) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      dispatchCartUpdate();
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  };

  // Load cart on mount
  useEffect(() => {
    setItems(loadCart());
    setIsLoaded(true);
  }, []);

  // Listen for cart updates from other components
  useEffect(() => {
    const handleCartUpdate = () => {
      setItems(loadCart());
    };

    window.addEventListener(CART_UPDATE_EVENT, handleCartUpdate);
    return () => {
      window.removeEventListener(CART_UPDATE_EVENT, handleCartUpdate);
    };
  }, []);

  const addItem = (newItem: CartItem) => {
    if (
      !newItem.product ||
      !newItem.product.id ||
      !newItem.size ||
      newItem.quantity <= 0
    ) {
      console.error("Invalid cart item:", newItem);
      return;
    }

    const currentCart = loadCart();
    
    // Find existing item with same product, size, AND color
    const existingIndex = currentCart.findIndex(
      (item) =>
        item.product.id === newItem.product.id && 
        item.size === newItem.size &&
        item.color === newItem.color // Check color too
    );

    let updatedCart: CartItem[];
    if (existingIndex >= 0) {
      // Update existing item quantity
      updatedCart = [...currentCart];
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        quantity: updatedCart[existingIndex].quantity + newItem.quantity,
      };
    } else {
      // Add new item
      updatedCart = [...currentCart, { ...newItem }];
    }

    setItems(updatedCart);
    saveCart(updatedCart);
  };

  const removeItem = (productId: string, size: string, color?: string) => {
    if (!productId || !size) {
      console.error("Invalid parameters for removeItem:", { productId, size, color });
      return;
    }

    const currentCart = loadCart();
    const updatedCart = currentCart.filter(
      (item) => !(
        item.product.id === productId && 
        item.size === size &&
        item.color === color // Match color too
      )
    );

    setItems(updatedCart);
    saveCart(updatedCart);
  };

  const updateQuantity = (
    productId: string,
    size: string,
    quantity: number,
    color?: string
  ) => {
    if (!productId || !size) {
      console.error("Invalid parameters for updateQuantity:", {
        productId,
        size,
        quantity,
        color,
      });
      return;
    }

    if (quantity <= 0) {
      removeItem(productId, size, color);
      return;
    }

    const currentCart = loadCart();
    const updatedCart = currentCart.map((item) =>
      item.product.id === productId && 
      item.size === size &&
      item.color === color // Match color too
        ? { ...item, quantity }
        : item
    );

    setItems(updatedCart);
    saveCart(updatedCart);
  };

  const clearCart = () => {
    setItems([]);
    saveCart([]);
  };

  const getItemQuantity = (productId: string, size: string, color?: string): number => {
    const item = items.find(
      (item) => 
        item.product.id === productId && 
        item.size === size &&
        item.color === color // Match color too
    );
    return item ? item.quantity : 0;
  };

  const isInCart = (productId: string, size: string, color?: string): boolean => {
    return items.some(
      (item) => 
        item.product.id === productId && 
        item.size === size &&
        item.color === color // Match color too
    );
  };

  // Calculate totals
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce((sum, item) => {
    const price = item.product.discount_price || item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const totalOriginalPrice = items.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);

  const totalSavings = totalOriginalPrice - totalPrice;

  return {
    items,
    isLoaded,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
    isInCart,
    totalItems,
    totalPrice,
    totalOriginalPrice,
    totalSavings,
  };
}