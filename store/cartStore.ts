import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  color: { name: string; hex: string };
  size: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string, colorName: string, size: string) => void;
  updateQuantity: (id: string, colorName: string, size: string, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
  toggleCart: () => void;
  getCartSubtotal: () => number;
  getCartItemsCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (newItem) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          (item) =>
            item.id === newItem.id &&
            item.color.name === newItem.color.name &&
            item.size === newItem.size
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += newItem.quantity || 1;
          set({ items: updatedItems, isOpen: true });
        } else {
          set({
            items: [...items, { ...newItem, quantity: newItem.quantity || 1 }],
            isOpen: true,
          });
        }
      },
      removeItem: (id, colorName, size) => {
        set({
          items: get().items.filter(
            (item) =>
              !(item.id === id && item.color.name === colorName && item.size === size)
          ),
        });
      },
      updateQuantity: (id, colorName, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id, colorName, size);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id && item.color.name === colorName && item.size === size
              ? { ...item, quantity }
              : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      setIsOpen: (isOpen) => set({ isOpen }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      getCartSubtotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
      getCartItemsCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "lumiere-cart-storage",
    }
  )
);
