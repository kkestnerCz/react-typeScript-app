import { ReactNode } from "react";

import { OrderProvider } from "./OrderContext";
import { StatusProvider } from "./StatusContext";

const AppProviders = ({ children }: { children: ReactNode }) => (
  <StatusProvider>
    <OrderProvider>{children}</OrderProvider>
  </StatusProvider>
);

export default AppProviders;
