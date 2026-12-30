import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type AlertType = "error" | "success" | "info";

type Alert = {
  type: AlertType;
  message: string;
};

type StatusContextValue = {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  alert: Alert | null;
  showAlert: (type: AlertType, message: string) => void;
};

const StatusContext = createContext<StatusContextValue | null>(null);

// Loading bar and messages. Kept apart from the order, so that showing
// a message does not re-render the form.
export const StatusProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<Alert | null>(null);

  const showAlert = useCallback(
    (type: AlertType, message: string) => setAlert({ type, message }),
    []
  );

  const value = useMemo(
    () => ({ loading, setLoading, alert, showAlert }),
    [loading, alert, showAlert]
  );

  return (
    <StatusContext.Provider value={value}>{children}</StatusContext.Provider>
  );
};

export const useStatus = () => {
  const context = useContext(StatusContext);
  if (!context) throw new Error("useStatus must be used inside StatusProvider");
  return context;
};
