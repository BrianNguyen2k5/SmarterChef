# 📂 Project Structure (Next.js + Node.js + Prisma + PostgreSQL Cloud)
## I. Cấu trúc file 
```
frontend/               # Next.js, React
├── app/                # App Router 
├── components/         # UI components
├── public/             # Static files (images, icons...)
├── styles/             # CSS
├── package.json
└── next.config.js
|
backend/                # Node.js, Prisma, Prisma.client
├── src/
│   ├── index.ts        # Entry point server (Express/Fastify...)
│   ├── routes/         # API endpoints
│   ├── controllers/    # Xử lý logic request
│   ├── services/       # Business logic (gọi DB qua prisma client)
│   ├── middlewares/    # Auth, logger...
│   └── utils/          # Helper functions (hash password, JWT...)
│
├── prisma/
│   ├── schema.prisma   # Định nghĩa models (NguoiDung, MonAn...)
│   ├── migrations/     # Lịch sử migrate (tự tạo sau mỗi lần migrate)
│   └── seed.ts         # Script seed data mặc định
│
├── .env                # DATABASE_URL cho PostgreSQL cloud
├── package.json
└── tsconfig.json
```

## II. Database (PostgreSQL Cloud)
- Nơi lưu dữ liệu chung cho toàn bộ nhóm.
- FE và BE đều kết nối tới đây (qua API key/connection string).
---

## III. Workflow in BE
1. **Cài prisma**
    - Lưu ý: phải tạo và set node.js cho backend trước
    ```bash
    cd backend
    npm install prisma @prisma/client
    npx prisma init
    ```
    - Lệnh này sẽ tạo:
        -	Thư mục prisma/
        -	File prisma/schema.prisma
        -	File .env (chứa DATABASE URL)
2. **Tạo project database**
    - Đặt tên
    - Chọn Prisma Postgres
    - Chọn region: Singapore (gần VietNam nhất)
3. **Kết nối PostgreSQL cloud**
   ```
   Nếu thích tự tạo database riêng thì làm theo cách 1 này:
    - Trong trình duyệt prisma -> vào dự án -> prisma postgres -> setup -> generate database credentials -> copy URL đưa vào file .env
    - **LƯU Ý**: Tạo .env và sửa URL (khi push lên git không có file .env)
   ```
   ```
   Nếu muốn dùng database chung của nhóm thì theo cách 2 này:
   B1: terminal --> cd smarterchef/backend
   B2: tạo folder backend --> tạo file tên: ".env"
   B3: Paste đoạn dưới này vào:
   DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqd3RfaWQiOjEsInNlY3VyZV9rZXkiOiJza18wSi0yblhkMzhHRlROaFZ3UXo0eTgiLCJhcGlfa2V5IjoiMDFLNTk3QUFSTTNEUVo2TUFNOTlLWkhNNE4iLCJ0ZW5hbnRfaWQiOiIzYWYwOWNkMzkzMmEwNjAyMTUwMGQ3OTNjODViOTg5NDYxNTM5YWFmM2I5Mjc3MjA2ZjNmZjUyNjZmNzA1ZjNhIiwiaW50ZXJuYWxfc2VjcmV0IjoiMDE2NjIxMDctYjJjZC00YzFiLTliYjAtODllZmZiY2E2ZThlIn0.iwBAdYdsZ9zjTHymRpkBPkKpYIeV3XZTFOEy7CAahaU"```
   
- Nếu cần coi database trên giao diện UI gõ: npx prisma studio (Trong quá trình tải nó sẽ yêu cầu tải prisma@... thì cứ chọn yes)
4. **Định nghĩa bảng**
   - Viết models trong `backend/prisma/schema.prisma` (bảng, khóa chính, khóa ngoại, ràng buộc)
5. **Tạo bảng trên PostgreSQL Cloud**
   ```bash
   npx prisma migrate dev --name init
   ```
6. **Seed data mặc định**
- Viết trong `backend/prisma/seed.js`
  
  ```bash
  npm pkg set prisma.seed="node prisma/seed.js"
  npx prisma db seed
  ```

  - Lưu ý: 
  + xóa dữ liệu trong trên database (chưa xóa bảng)
  ```npx prisma migrate reset --force```
  + xóa bảng ở database và tạo lại migrate từ schema.prisma (ở locol)
  ```npx prisma migrate dev --name init --create-only```
  + apply lên database -> "npx prisma db seed"
  ```npx prisma migrate dev```
  
7. **BE gọi Prisma Client**
- Ví dụ: `backend/src/services/testDatabase.js`:
 

8. **FE gọi API từ BE**
- FE **không truy cập trực tiếp DB**, chỉ fetch API:
- Trước khi FE gọi API từ BE
    + Tạo express server trong BE trước
    + Cài CORS trong BE
    ```bash
    cd backend
    npm install cors
    ```
    + Chạy BE server
    ```bash
    cd backend
    node src/server.js
    ```
- Test FE gọi API
    + Test trong browser -> console
    ```ts
        // Test GET
        fetch('http://localhost:3001/api/users')
        .then(res => res.json())
        .then(data => console.log('Users:', data));

        // Test POST
        fetch('http://localhost:3001/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            MaND: 'ND888', 
            TenND: 'Ngân', 
            Mail: 'ngan@gmail.com',
            MatKhau: '123456',
            MaLoaiND: 'USER'
        })
        })
        .then(res => res.json())
        .then(data => console.log('Created user:', data));
    ```
    + Test trong FE

## IV. Tóm tắt
- FE (Next.js):
  - Chỉ gọi API từ BE.
  - Không cài Prisma, không đụng DB trực tiếp.

- BE (Node.js + Prisma):
  - Quản lý schema (migrations, seed).
  - Gọi Prisma Client để thao tác CRUD với DB cloud.
  - Expose API cho FE gọi.

- DB (PostgreSQL cloud):
  - Chỉ là nơi chứa dữ liệu.
  - Prisma (trong BE) lo chuyện sync schema, seed data.
