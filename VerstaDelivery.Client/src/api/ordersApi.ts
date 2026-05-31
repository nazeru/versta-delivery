import { httpClient } from "@/api/httpClient";
import type {
  CreateOrderRequest,
  CreateOrderResponse,
  OrderDetails,
  OrderListItem,
} from "@/types/order";

export const ordersApi = {
  getAll: async () => {
    const response = await httpClient.get<OrderListItem[]>("/api/orders");

    return response.data;
  },

  getById: async (id: number) => {
    const response = await httpClient.get<OrderDetails>(`/api/orders/${id}`);

    return response.data;
  },

  create: async (payload: CreateOrderRequest) => {
    const response = await httpClient.post<CreateOrderResponse>(
      "/api/orders",
      payload,
    );

    return response.data;
  },
};
