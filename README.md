# Versta Delivery

Тестовое web-приложение для приемки заказов на доставку.

## Стек

- ASP.NET 9 Web API
- Entity Framework Core
- PostgreSQL
- React + TypeScript + Vite
- React Router
- Axios
- Tailwind CSS + shadcn-style UI components
- Swagger UI
- Docker Compose

## Функциональность

- Создание заказа на доставку.
- Просмотр списка заказов.
- Просмотр созданного заказа в режиме чтения.
- Автоматическая генерация номера заказа в формате `VD-000001`.

## Архитектура

Backend сделан простой слоистой структурой:

```text
VerstaDelivery.Api/
  Controllers
  Contracts/Orders
  Data
  Migrations
  Models
  Services
```

Frontend:

```text
VerstaDelivery.Client/
  src/api
  src/components
  src/components/ui
  src/pages
  src/types
  src/utils
```

Основные решения:

- EF Core используется напрямую через `DbContext`, без лишнего Repository-слоя.
- API не возвращает EF-сущности напрямую, наружу отдаются DTO из `Contracts`.
- Номер заказа генерируется через PostgreSQL sequence.
- Ограничения БД описаны через Fluent API и миграцию.
- Frontend общается с backend через REST API.
- Во frontend настроен import alias `@` на `src`.
- Авторизация не добавлена намеренно: ее нет в тестовом задании.

## Требования

Для запуска через Docker:

- Docker
- Docker Compose
- Node.js 20+
- npm

Для локального запуска backend без Docker:

- .NET SDK 9
- PostgreSQL
- Node.js 20+
- npm

## Быстрый запуск

Из корня проекта поднимите PostgreSQL и API:

```bash
docker compose up --build
```

В отдельном терминале запустите frontend:

```bash
cd VerstaDelivery.Client
npm install
npm run dev
```

После запуска:

```text
Frontend:     http://localhost:5173
Frontend alt: http://127.0.0.1:5173
API:          http://localhost:5225
OpenAPI:      http://localhost:5225/openapi/v1.json
Swagger UI:   http://localhost:5225/swagger
```

Миграции применяются автоматически при старте API.

## Локальный запуск backend

Можно поднять только PostgreSQL через Docker:

```bash
docker compose up -d postgres
```

Затем запустить API локально:

```bash
dotnet run --project VerstaDelivery.Api
```

Backend использует connection string из `VerstaDelivery.Api/appsettings.Development.json`:

```text
Host=localhost;Port=5432;Database=versta_delivery;Username=versta;Password=versta
```

Frontend запускается отдельно:

```bash
cd VerstaDelivery.Client
npm install
npm run dev
```

## Проверка сборки

Backend:

```bash
dotnet build VerstaDelivery.Api/VerstaDelivery.Api.csproj
```

Frontend:

```bash
cd VerstaDelivery.Client
npm run build
```

Docker Compose config:

```bash
docker compose config
```

## API

```text
POST /api/orders
GET  /api/orders
GET  /api/orders/{id}
```

Пример создания заказа:

```json
{
  "senderCity": "Москва",
  "senderAddress": "ул. Ленина, 1",
  "recipientCity": "Казань",
  "recipientAddress": "ул. Баумана, 10",
  "cargoWeightKg": 12.5,
  "pickupDate": "2026-06-05"
}
```

Пример проверки через curl:

```bash
curl -X POST http://localhost:5225/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "senderCity": "Москва",
    "senderAddress": "ул. Ленина, 1",
    "recipientCity": "Казань",
    "recipientAddress": "ул. Баумана, 10",
    "cargoWeightKg": 12.5,
    "pickupDate": "2026-06-05"
  }'
```

## Остановка

Остановить контейнеры:

```bash
docker compose down
```

Остановить контейнеры и удалить volume с базой:

```bash
docker compose down -v
```
