import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "@/api/httpClient";
import { ordersApi } from "@/api/ordersApi";
import { PageHeader } from "@/components/PageHeader";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OrderListItem } from "@/types/order";
import { formatDate, formatWeight } from "@/utils/formatters";

export function OrdersListPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    ordersApi
      .getAll()
      .then(setOrders)
      .catch((requestError: unknown) =>
        setError(getApiErrorMessage(requestError)),
      )
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        action={
          <Button onClick={() => navigate("/orders/new")}>Создать заказ</Button>
        }
        eyebrow="Личный кабинет"
        title="Заказы на доставку"
      />

      {isLoading && (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            Загрузка заказов...
          </CardContent>
        </Card>
      )}
      {error && (
        <Alert>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && orders.length === 0 && (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            Заказов пока нет.
          </CardContent>
        </Card>
      )}

      {!isLoading && !error && orders.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Номер</TableHead>
                  <TableHead>Отправитель</TableHead>
                  <TableHead>Получатель</TableHead>
                  <TableHead>Вес</TableHead>
                  <TableHead>Дата забора</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow
                    className="cursor-pointer outline-none hover:bg-accent focus:bg-accent"
                    key={order.id}
                    onClick={() => navigate(`/orders/${order.id}`)}
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        navigate(`/orders/${order.id}`);
                      }
                    }}
                  >
                    <TableCell className="whitespace-nowrap font-semibold text-primary">
                      {order.orderNumber}
                    </TableCell>
                    <TableCell>
                      <strong className="block">{order.senderCity}</strong>
                      <span className="mt-1 block text-muted-foreground">
                        {order.senderAddress}
                      </span>
                    </TableCell>
                    <TableCell>
                      <strong className="block">{order.recipientCity}</strong>
                      <span className="mt-1 block text-muted-foreground">
                        {order.recipientAddress}
                      </span>
                    </TableCell>
                    <TableCell>{formatWeight(order.cargoWeightKg)}</TableCell>
                    <TableCell>{formatDate(order.pickupDate)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
