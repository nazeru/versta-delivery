import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getApiErrorMessage } from "@/api/httpClient";
import { ordersApi } from "@/api/ordersApi";
import { PageHeader } from "@/components/PageHeader";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { OrderDetails } from "@/types/order";
import { formatDate, formatDateTime, formatWeight } from "@/utils/formatters";

export function OrderDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const orderId = Number(id);
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isInteger(orderId) || orderId <= 0) {
      setError("Некорректный номер заказа.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    ordersApi
      .getById(orderId)
      .then(setOrder)
      .catch((requestError: unknown) =>
        setError(getApiErrorMessage(requestError)),
      )
      .finally(() => setIsLoading(false));
  }, [orderId]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHeader
        action={
          <Button variant="outline" onClick={() => navigate("/orders")}>
            К списку
          </Button>
        }
        eyebrow="Просмотр"
        title={order?.orderNumber ?? "Заказ"}
      />

      {isLoading && (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            Загрузка заказа...
          </CardContent>
        </Card>
      )}
      {error && (
        <Alert>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && order && (
        <Card>
          <CardContent className="divide-y p-0">
            <ReadOnlyField label="Номер заказа" value={order.orderNumber} />
            <ReadOnlyField label="Город отправителя" value={order.senderCity} />
            <ReadOnlyField
              label="Адрес отправителя"
              value={order.senderAddress}
            />
            <ReadOnlyField
              label="Город получателя"
              value={order.recipientCity}
            />
            <ReadOnlyField
              label="Адрес получателя"
              value={order.recipientAddress}
            />
            <ReadOnlyField
              label="Вес груза"
              value={formatWeight(order.cargoWeightKg)}
            />
            <ReadOnlyField
              label="Дата забора груза"
              value={formatDate(order.pickupDate)}
            />
            <ReadOnlyField
              label="Создан"
              value={formatDateTime(order.createdAt)}
            />
          </CardContent>
        </Card>
      )}
    </section>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-4">
      <span className="text-sm text-muted-foreground">{label}</span>
      <strong className="break-words text-sm font-medium text-foreground">
        {value}
      </strong>
    </div>
  );
}
