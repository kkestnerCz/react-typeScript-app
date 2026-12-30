import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "./App";
import { loadOrder, sendOrder } from "./api/orders";

jest.mock("./api/orders", () => ({
  loadOrder: jest.fn(),
  sendOrder: jest.fn(),
  getErrorMessage: () => "The API failed",
}));

const order = {
  name: "Jane",
  surname: "Doe",
  street: "Long street",
  houseNr: "5",
  city: "Prague",
  zipCode: "11000",
  phone: "123456789",
};

beforeEach(() => {
  window.location.hash = "";
  (loadOrder as jest.Mock).mockResolvedValue({ order, message: "Loaded" });
  (sendOrder as jest.Mock).mockResolvedValue("Sent");
});

const loadAndSubmit = async () => {
  render(<App />);
  userEvent.click(screen.getByLabelText("Load data from api"));
  await waitFor(() => expect(screen.getByLabelText("Name")).toHaveValue("Jane"));
  userEvent.click(screen.getByText("Submit"));
  await screen.findByText("Preview");
};

test("an empty form shows an error on every field", async () => {
  render(<App />);
  userEvent.click(screen.getByText("Submit"));
  expect(await screen.findAllByText("This field is required")).toHaveLength(7);
  expect(screen.queryByText("Preview")).not.toBeInTheDocument();
});

test("a loaded order can be sent", async () => {
  await loadAndSubmit();
  expect(screen.getByText(/Long street 5/)).toBeInTheDocument();
  userEvent.click(screen.getByText("Send package"));
  expect(
    await screen.findByText("Thank you for your order.")
  ).toBeInTheDocument();
});

test("a failed send shows the error and keeps the preview open", async () => {
  (sendOrder as jest.Mock).mockRejectedValue(new Error("fail"));
  await loadAndSubmit();
  userEvent.click(screen.getByText("Send package"));
  expect(await screen.findByText("The API failed")).toBeInTheDocument();
  expect(screen.getByText("Preview")).toBeInTheDocument();
});
