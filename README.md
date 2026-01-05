# AICP Admin Frontend

Tài liệu onboarding dành cho thực tập sinh. Mục tiêu: giúp bạn hiểu nhanh cấu trúc dự án, chạy được local, và bắt đầu làm task nhỏ an toàn.

## 1) Tổng quan nhanh

- Stack: React 18 + Vite + TypeScript
- UI: Ant Design, TailwindCSS, SCSS
- State: Redux Toolkit
- Data fetching: React Query
- i18n: i18next
- Routing: React Router
- HTTP: Axios (có xử lý token/refresh token)

## 2) Yêu cầu môi trường

- Node.js >= 16
- npm hoặc yarn
- Git

## 3) Cài đặt và chạy local

```bash
# 1. Cài dependencies
npm i

# 2. Tạo file env
cp .env.example .env

# 3. Chạy dev server
yarn dev hoặc npm run dev
```

Mặc định Vite sẽ chạy ở `http://localhost:5173`.

## 4) Biến môi trường

File mẫu: `.env.example`

| Biến                  | Ý nghĩa                  |
| --------------------- | ------------------------ |
| `VITE_APP_NAME`       | Tên app hiển thị         |
| `VITE_SHORT_APP_NAME` | Tên rút gọn              |
| `VITE_NAME`           | Tên đầy đủ               |
| `VITE_BASE_URL_API`   | Base URL cho API (Axios) |
| `VITE_BACKEND_URL`    | URL backend tham khảo    |

Lưu ý: Vite chỉ đọc biến có prefix `VITE_`.

## 5) Scripts thường dùng

| Lệnh                    | Mô tả            |
| ----------------------- | ---------------- |
| `npm run dev`           | Chạy dev server  |
| `npm run build`         | Build production |
| `npm run preview`       | Preview build    |
| `npm run test`          | Vitest watch     |
| `npm run test:no-watch` | Chạy test 1 lần  |
| `npm run test:coverage` | Test + coverage  |
| `npm run lint`          | ESLint           |
| `npm run format`        | Prettier         |
| `npm run type-check`    | TypeScript check |

## 6) Kiến trúc thư mục chính

```text
src/
  core/               # Config, services, redux, hooks, utils
  pages/              # Mỗi folder là một màn hình
  assets/             # Ảnh, icon, static assets
  router.tsx          # Cấu hình router gốc
  main.tsx            # Entry: Provider, theme, i18n
  main.scss           # Global styles
```

### core/

- `src/core/config/axios` cấu hình Axios và xử lý refresh token
- `src/core/services` nơi gọi API theo module
- `src/core/redux` store + slices
- `src/core/routes` định nghĩa route public/private
- `src/core/locales` file i18n (`en.json`, `vi.json`)
- `src/core/constants` các hằng số như route path, storage key

### pages/

Mỗi page là một màn hình (Dashboard, User, Course, ...). Thường export qua `src/pages/index.ts`.

## 7) Routing

- Router gốc: `src/router.tsx`
- Public routes: `src/core/routes/public.tsx`
- Private routes: `src/core/routes/private.tsx`

Cách thêm màn hình mới:

1. Tạo page trong `src/pages/<NewPage>`
2. Export trong `src/pages/index.ts`
3. Thêm path trong `src/core/constants` (nếu có)
4. Đăng ký route ở `src/core/routes/private.tsx` hoặc `public.tsx`

## 8) State & Data

- Redux store: `src/core/redux/store.ts`
- Slices: `src/core/redux/features/*`
- React Query dùng cho data fetching/caching
- API services: `src/core/services/*`

Axios interceptor nằm ở `src/core/config/axios/index.ts`:

- Tự gắn access token
- Tự gọi refresh token khi Unauthorized

## 9) i18n

- Cấu hình: `src/core/config/i18n.ts`
- File dịch: `src/core/locales/en.json`, `src/core/locales/vi.json`

## 10) Styling & UI

- Ant Design theme cấu hình ở `src/main.tsx`
- TailwindCSS sử dụng song song với SCSS
- Global style: `src/main.scss`

## 11) Quy ước làm việc

- Import alias: dùng `@app/*` (theo `tsconfig.json`)
- Giữ strict typing, không dùng `any` nếu không cần thiết
- Chạy `npm run lint` và `npm run format` trước khi mở PR

## 12) Khi gặp lỗi thường gặp

- API lỗi 401: kiểm tra token trong localStorage và `VITE_BASE_URL_API`
- Không load được trang: kiểm tra route đã đăng ký đúng `public/private`
- i18n không đổi ngôn ngữ: kiểm tra `localStorage` key và file dịch
