import { getErrorMessage, loadOrder, sendOrder } from "../api/orders";
import { useOrder } from "../contexts/OrderContext";
import { useStatus } from "../contexts/StatusContext";

// Connects the API calls to the loading bar and messages.
// Both functions resolve to true on success and false on failure.
export const useOrderApi = () => {
  const { setOrder } = useOrder();
  const { setLoading, showAlert } = useStatus();

  const run = async (request: () => Promise<string | undefined>) => {
    setLoading(true);
    try {
      const message = await request();
      showAlert("success", message || "Done.");
      return true;
    } catch (error) {
      showAlert("error", getErrorMessage(error));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const load = () =>
    run(async () => {
      const { order, message } = await loadOrder();
      setOrder(order);
      return message;
    });

  const send = () => run(sendOrder);

  return { load, send };
};
