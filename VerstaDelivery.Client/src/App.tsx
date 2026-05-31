import { Link, Navigate, NavLink, Route, Routes } from "react-router-dom";
import logoUrl from "@/assets/logo.svg";
import { Button } from "@/components/ui/button";
import { CreateOrderPage } from "@/pages/CreateOrderPage";
import { OrderDetailsPage } from "@/pages/OrderDetailsPage";
import { OrdersListPage } from "@/pages/OrdersListPage";

export function App() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-card">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link
            className="inline-flex items-center no-underline"
            to="/orders"
            aria-label="Versta Delivery"
          >
            <img className="h-10 w-auto" src={logoUrl} alt="Versta Delivery" />
          </Link>
          <nav className="flex gap-2" aria-label="Основная навигация">
            <Button asChild variant="outline">
              <NavLink to="/orders">Заказы</NavLink>
            </Button>
            <Button asChild>
              <NavLink to="/orders/new">Новый заказ</NavLink>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route element={<Navigate replace to="/orders" />} path="/" />
          <Route element={<OrdersListPage />} path="/orders" />
          <Route element={<CreateOrderPage />} path="/orders/new" />
          <Route element={<OrderDetailsPage />} path="/orders/:id" />
        </Routes>
      </main>
    </div>
  );
}
