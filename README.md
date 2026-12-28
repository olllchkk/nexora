# NEXORA — KNOW MORE. CREATE BETTER.

MVP цифрової платформи знань на базі **Next.js (App Router) + TypeScript + Tailwind CSS + Supabase + WayForPay + Resend**.

## Швидкий старт

1. Скопіюйте змінні середовища:
   ```bash
   cp .env.example .env.local
   ```
2. Заповніть ключі у `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (лише для сервера)
   - `WAYFORPAY_MERCHANT_ACCOUNT`
   - `WAYFORPAY_SECRET_KEY` (лише для сервера)
   - `RESEND_API_KEY`
   - `APP_URL`
3. Застосуйте міграцію `supabase/migrations/0001_nexora_schema.sql` та `supabase/seed.sql` у вашому Supabase проєкті.
4. Створіть приватний Storage bucket `nexora-private` у Supabase Storage.
5. Запустіть дев-сервер:
   ```bash
   npm run dev
   ```

## Чеклист тестування безпеки та інтеграцій

### 1. Row Level Security (RLS)
- [ ] Анонімний клієнт не може читати `orders`, `order_items`, `payments`, `entitlements`, `entitlement_contents`, `downloads`.
- [ ] Авторизований користувач бачить лише власні записи (`auth.uid() = user_id`) у `orders`, `entitlements`, `favorites`, `content_progress`, `downloads`.
- [ ] Користувач із `profiles.role = 'user'` не може змінювати свій `role` на `'admin'` або створювати `entitlements` напряму через Supabase client.
- [ ] Доступ до `/admin/*` перенаправляє не-адміністраторів на `/account` або `/login`.

### 2. Закриті посилання на матеріали (`/api/downloads/[fileId]`)
- [ ] Запит без сесії до `GET /api/downloads/[fileId]` повертає `401 Unauthorized`.
- [ ] Запит користувача без відповідного `entitlement` (SNAPSHOT / DYNAMIC / ALL_ACCESS) повертає `403 Forbidden`.
- [ ] Запит користувача з активним `entitlement` або для `is_free = true` створює `createSignedUrl(..., 60)` з TTL 60 секунд, записує подію в `downloads` та робить редирект.
- [ ] Прямий публічний URL до файлів у бакеті `nexora-private` недоступний.

### 3. Повторні webhook WayForPay (`POST /api/webhooks/wayforpay`)
- [ ] Запит із невалідним `merchantAccount` або підписом `merchantSignature` повертає `403`.
- [ ] Запит із невідповідною сумою (`amount`) або валютою (`currency !== 'UAH'`) повертає `400`.
- [ ] Перший валідний webhook із `transactionStatus: "Approved"` переводить `orders.status` у `'paid'`, створює запис у `payments`, створює `entitlements` (та `entitlement_contents` для `SNAPSHOT`), надсилає лист через Resend і повертає `200` із `status: "accept"`.
- [ ] Повторний ідентичний webhook для того самого `orderReference` та `transactionId` не створює дублів у `payments` / `entitlements` завдяки унікальним індексам та RPC `grant_order_entitlements`, не надсилає повторний лист (`already_paid = true`) і повертає `200` з `accept`.
