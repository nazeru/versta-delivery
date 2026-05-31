import { type FormEvent, type ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "@/api/httpClient";
import { ordersApi } from "@/api/ordersApi";
import { PageHeader } from "@/components/PageHeader";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CreateOrderRequest } from "@/types/order";

const initialForm: CreateOrderRequest = {
  senderCity: "",
  senderAddress: "",
  recipientCity: "",
  recipientAddress: "",
  cargoWeightKg: 1,
  pickupDate: "",
};

export function CreateOrderPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CreateOrderRequest>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const createdOrder = await ordersApi.create({
        ...form,
        senderCity: form.senderCity.trim(),
        senderAddress: form.senderAddress.trim(),
        recipientCity: form.recipientCity.trim(),
        recipientAddress: form.recipientAddress.trim(),
        cargoWeightKg: Number(form.cargoWeightKg),
      });

      navigate(`/orders/${createdOrder.id}`);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageHeader eyebrow="Создание" title="Новый заказ" />

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <FormSection title="Отправитель">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="senderCity">Город отправителя</Label>
                    <Input
                      id="senderCity"
                      maxLength={100}
                      required
                      value={form.senderCity}
                      onChange={(event) =>
                        setForm({ ...form, senderCity: event.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="senderAddress">Адрес отправителя</Label>
                    <Input
                      id="senderAddress"
                      maxLength={300}
                      required
                      value={form.senderAddress}
                      onChange={(event) =>
                        setForm({ ...form, senderAddress: event.target.value })
                      }
                    />
                  </div>
                </div>
              </FormSection>

              <FormSection title="Получатель">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="recipientCity">Город получателя</Label>
                    <Input
                      id="recipientCity"
                      maxLength={100}
                      required
                      value={form.recipientCity}
                      onChange={(event) =>
                        setForm({ ...form, recipientCity: event.target.value })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="recipientAddress">Адрес получателя</Label>
                    <Input
                      id="recipientAddress"
                      maxLength={300}
                      required
                      value={form.recipientAddress}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          recipientAddress: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </FormSection>

              <FormSection title="Груз">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="cargoWeightKg">Вес груза, кг</Label>
                    <Input
                      id="cargoWeightKg"
                      min="0.001"
                      required
                      step="0.001"
                      type="number"
                      value={form.cargoWeightKg}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          cargoWeightKg: Number(event.target.value),
                        })
                      }
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="pickupDate">Дата забора груза</Label>
                    <Input
                      id="pickupDate"
                      required
                      type="date"
                      value={form.pickupDate}
                      onChange={(event) =>
                        setForm({ ...form, pickupDate: event.target.value })
                      }
                    />
                  </div>
                </div>
              </FormSection>
            </div>

            {error && (
              <Alert className="mt-5">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                type="button"
                onClick={() => navigate("/orders")}
              >
                Отмена
              </Button>
              <Button disabled={isSubmitting} type="submit">
                {isSubmitting ? "Сохранение..." : "Создать заказ"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t pt-5 first:border-t-0 first:pt-0">
      <legend className="mb-4 text-sm font-semibold text-foreground">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}
