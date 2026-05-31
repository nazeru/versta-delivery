export type OrderListItem = {
  id: number;
  orderNumber: string;
  senderCity: string;
  senderAddress: string;
  recipientCity: string;
  recipientAddress: string;
  cargoWeightKg: number;
  pickupDate: string;
  createdAt: string;
};

export type OrderDetails = OrderListItem;

export type CreateOrderRequest = {
  senderCity: string;
  senderAddress: string;
  recipientCity: string;
  recipientAddress: string;
  cargoWeightKg: number;
  pickupDate: string;
};

export type CreateOrderResponse = {
  id: number;
  orderNumber: string;
};
