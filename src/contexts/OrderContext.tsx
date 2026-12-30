import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type Order = {
  name: string;
  surname: string;
  street: string;
  houseNr: string;
  city: string;
  zipCode: string;
  phone: string;
};

export const emptyOrder: Order = {
  name: "",
  surname: "",
  street: "",
  houseNr: "",
  city: "",
  zipCode: "",
  phone: "",
};

type OrderContextValue = {
  order: Order;
  setOrder: (order: Order) => void;
  clearOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [order, setOrder] = useState<Order>(emptyOrder);
  const clearOrder = useCallback(() => setOrder(emptyOrder), []);

  const value = useMemo(
    () => ({ order, setOrder, clearOrder }),
    [order, clearOrder]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used inside OrderProvider");
  return context;
};
