## To install node_modules
```bash
    cd backend
    npm install
    node app.js
```

---
template folder structure:
backend
│── prisma/                
│   └── schema.prisma            # Định nghĩa schema DB (Prisma ORM)
│
│── src/
│   ├── config/                  # Các file cấu hình
│   │   ├── db.js                # Khởi tạo PrismaClient để kết nối PostgreSQL
│   │   ├── jwt.js               # Config & helper JWT
│   │   └── mailer.js            # Config gửi email
│   │
│   ├── middleware/              # Middleware chung
│   │   ├── auth.js              # Kiểm tra JWT/token
│   │   └── errorHandler.js      # Xử lý lỗi tập trung
│   │
│   ├── utils/                   # Hàm helper dùng chung
│   │   ├── hash.js              # Hash/verify password
│   │   └── pagination.js        # Hỗ trợ phân trang
│   │
│   ├── models/                  # Làm việc trực tiếp với Prisma
│   │   ├── userModel.js
│   │   ├── conversationModel.js
│   │   ├── messageModel.js
│   │   ├── foodModel.js
│   │   ├── forumPostModel.js
│   │   ├── voteModel.js
│   │   └── savedFoodModel.js
│   │
│   ├── services/                # Business logic
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── chatService.js
│   │   ├── exploreService.js
│   │   ├── communityService.js
│   │   ├── recipeService.js
│   │   ├── fileService.js
│   │   └── accountService.js
│   │
│   ├── controllers/             # Nhận request, gọi service, trả response
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── chatController.js
│   │   ├── exploreController.js
│   │   ├── communityController.js
│   │   ├── recipeController.js
│   │   ├── fileController.js
│   │   └── accountController.js
│   │
│   ├── routes/                  # Khai báo endpoint & gắn controller
│       ├── authRoutes.js
│       ├── userRoutes.js
│       ├── chatRoutes.js
│       ├── exploreRoutes.js
│       ├── communityRoutes.js
│       ├── recipeRoutes.js
│       ├── fileRoutes.js
│       └── accountRoutes.js
│       └── index.js              # Gộp tất cả route
│
│
├── app.js                   # Tạo Express app, apply middleware, routes
└── tests/                   # Unit test & integration test
└── .env                     # Biến môi trường
└── package.json
└── README.md