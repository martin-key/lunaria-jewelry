"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface OrderSelection {
  /** Currently chosen piece name ("" means none yet) */
  selectedPiece: string;
  /** Set the selection without scrolling (used by the form's dropdown) */
  setSelectedPiece: (piece: string) => void;
  /** Choose a piece AND glide down to the order form (used by cards) */
  selectAndScroll: (piece: string) => void;
}

const OrderContext = createContext<OrderSelection | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selectedPiece, setSelectedPiece] = useState("");

  const selectAndScroll = useCallback((piece: string) => {
    setSelectedPiece(piece);
    if (typeof document !== "undefined") {
      document
        .getElementById("order")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <OrderContext.Provider
      value={{ selectedPiece, setSelectedPiece, selectAndScroll }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderSelection(): OrderSelection {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrderSelection must be used within an OrderProvider");
  }
  return ctx;
}
