import axios from "axios";

import { Order } from "../contexts/OrderContext";

const API_URL = "https://kkestner.cz/api/tstApiV1/";

type ApiResponse = {
  message?: string;
  user?: { name?: string; surname?: string; phone?: string | number };
  address?: {
    street?: string;
    houseNr?: string | number;
    city?: string;
    zipCode?: string | number;
  };
};

const callApi = async (type: "load" | "send", id: number) => {
  const { data } = await axios.get<ApiResponse>(API_URL, {
    params: { id, type },
  });
  return data;
};

// The demo API accepts an order with id 1 and refuses id 2. Every other try
// fails on purpose, starting with the first, to show both states in the UI.
let failNext = true;

// The demo API does not store anything, so the order itself is not sent.
export const sendOrder = async () => {
  const id = failNext ? 2 : 1;
  failNext = !failNext;
  const data = await callApi("send", id);
  return data.message;
};

export const loadOrder = async (): Promise<{
  order: Order;
  message?: string;
}> => {
  const { user, address, message } = await callApi("load", 1);
  return {
    message,
    order: {
      name: user?.name ?? "",
      surname: user?.surname ?? "",
      street: address?.street ?? "",
      houseNr: String(address?.houseNr ?? ""),
      city: address?.city ?? "",
      zipCode: String(address?.zipCode ?? ""),
      phone: String(user?.phone ?? ""),
    },
  };
};

export const getErrorMessage = (error: unknown) =>
  (axios.isAxiosError(error) && error.response?.data?.message) ||
  "Something went wrong, please try again.";
