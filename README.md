## Build project with docker

```bash
chmod +x run-all.sh
./run-all.sh
```

Sau đó, truy cập `http://localhost:3000` để xem UI (sau này sẽ tích hợp với backend, database).

---
## Project Folder Structure

```
smarterchef/
├── frontend/            # User Interface (React, Vue, Flutter Web, ...)
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── labels/      # Static labels for UI
│       └── services/    # API calls to backend
│
├── backend/             # Business logic & API routing (FastAPI, Flask, Django)
│   ├── app/
│   │   ├── api/         # API routers (e.g., /predict, /upload)
│   │   ├── core/        # Common configs: CORS, logging, etc.
│   │   ├── models/      # ORM Models (SQLAlchemy/Pydantic)
│   │   ├── services/    # Business logic & AI model calls
│   │   └── schemas/     # Request/Response Schemas (Pydantic)
│   ├── main.py          # Backend entry point
│   └── requirements.txt
│
├── ml_model/            # Standalone AI models
│   ├── food_image_model/    # Food recognition from images
│   │   ├── train.py
│   │   ├── infer.py
│   │   └── model.pt
│   ├── text_speech_model/   # Food recognition from text/speech
│   │   ├── train.py
│   │   ├── infer.py
│   │   └── model.pkl
│   └── multimodal/          # (Optional) Combine image & text
│       └── ...
│
├── database/            # Migrations, table creation scripts, seed data
│   ├── SQL files ...
│   └── schema.sql
│
├── scripts/             # Utilities: data conversion, image upload, etc.
│
├── docker/              # Dockerfiles & docker-compose
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
│
├── README.md
└── .gitignore
```

_ Vì github không tải folder quan trọng nhất "node_modules" lên, được dùng để lưu trữ dữ liệu của thư viện Nextjs.

_ Thực hiện LẦN LƯỢT các mã lệnh sau để install data thư viện cho smarterchef:

```
cd smarterchef/frontend
npm install react@19.1.0 react-dom@19.1.0 next@15.4.2
npm install -D typescript@^5 @types/node@^20 @types/react@^19 @types/react-dom@^19 @tailwindcss/postcss@^4 tailwindcss@^4 eslint@^9 eslint-config-next@15.4.2 @eslint/eslintrc@^3
```
