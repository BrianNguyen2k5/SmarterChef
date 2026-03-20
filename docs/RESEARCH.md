## Backend
- FastAPI/Python
```
backend/
├── api/                   # Định nghĩa các route
│   ├── v1/
│   │   ├── endpoints/     # endpoint người dùng, món ăn,...
│   │   └── deps.py
│   |
├── core/                  # Cấu hình ứng dụng và bảo mật
│   ├── config.py
│   └── security.py
│   |
├── models/                # ORM models cho DB (Pydantic/Tortoise)
│   └── user.py
│   |
├── services/              # Logic nghiệp vụ chính
│   └── recommend.py       # Gợi ý món ăn, gọi AI,...
│   |
├── ai/ 
│   ├── food_image/        # Nhận diện từ ảnh
│   │   ├── model.py       # Load mô hình, predict ảnh
│   │   └── model.pt       # File mô hình đã huấn luyện
│   ├── food_text/      # Nhận diện văn bản/giọng nói
│   │   ├── model.py       # Xử lý từ mô tả món ăn
│   │   └── model.pkl
│   └── __init__.py      # Khởi tạo mô-đun AI
│   |
├── utils/                 # Hàm tiện ích dùng chung. Resize ảnh, decode base64,...
│
├── main.py 
├── requirements.txt
└── .env
```
#### backend/requirements.txt
```plaintext
fastapi
uvicorn
...
```

#### backend/.env
```plaintext
DATABASE_URL=postgresql://user:password@localhost/dbname
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

#### backend/main.py: 
    Sử dụng FastAPI để khởi tạo ứng dụng, định nghĩa các route và middleware.

#### backend/api
- **backend/api/v1/**: Thư mục này chứa các tệp định nghĩa các đường dẫn (route) của API, ví dụ như các chức năng tạo, đọc, cập nhật, xóa (CRUD) người dùng, tìm kiếm hoặc lọc dữ liệu. Các route này được tổ chức theo phiên bản (v1, v2, ...) để dễ dàng quản lý và mở rộng về sau. (Định nghĩa các API endpoints)

- **backend/api/deps.py**: chứa các dependency cho FastAPI (tức là các hàm, lớp được sử dụng để tái sử dụng), như xác thực người dùng, kết nối cơ sở dữ liệu. (Định nghĩa các hàm/phụ trợ dùng chung cho các API)

#### backend/core
- **backend/core/config.py**: chứa các cấu hình chung cho ứng dụng, như thông tin kết nối cơ sở dữ liệu, thông tin bảo mật, v.v. (Cấu hình ứng dụng)
- **backend/core/security.py**: chứa các chức năng liên quan đến bảo mật, như mã hóa mật khẩu, xác thực người dùng, v.v. (Bảo mật ứng dụng)

#### backend/models
- **backend/models/**: Chứa các model AI được dùng để xử lý các tác vụ như nhận diện thực phẩm từ hình ảnh, văn bản hoặc giọng nói. Các mô hình này có thể được huấn luyện và lưu trữ dưới dạng tệp tin (ví dụ: model.pt, model.pkl). (Định nghĩa các mô hình AI)

#### backend/services
- **backend/services/**: Chứa các logic xử lý chính của ứng dụng, như xử lý dữ liệu, tương tác với cơ sở dữ liệu, gọi các mô hình AI, v.v. (Xử lý logic ứng dụng)

#### backend/utils
- **backend/utils/**: Chứa các hàm tiện ích dùng chung, như chuyển đổi định dạng dữ liệu, xử lý chuỗi, v.v. (Các hàm tiện ích dùng chung)

### Quy trình phát triển backend
1. **Cài đặt môi trường**: Cài đặt các thư viện cần thiết từ `requirements.txt` 

---
## Deployment and Docker

Structure file

```
smarterchef/
├── docker/
│   ├── .dockerignore       # Ignore files in Docker context
│   ├── Dockerfile.frontend # Next.js frontend application
│   ├── Dockerfile.backend  # FastAPI backend application
│   └── docker-compose.yml          #Orchestration file for all services
└── ...
```

### Tổng quan về Docker và Deployment

Docker giúp đóng gói ứng dụng cùng với tất cả dependencies (thư viện, tệp cấu hình, ...) thành các container độc lập, đảm bảo ứng dụng chạy nhất quán trên mọi môi trường.

#### Những gì bạn cần làm:

1. **Chuẩn bị môi trường**:
   - Cài đặt Docker và Docker Compose trên máy của bạn
   - Clone repository về máy local
   - Tạo file `.env.production` với các biến môi trường cần thiết

2. **Build và chạy ứng dụng**:
   ```bash
   # Chạy lệnh này để build và start tất cả services
   docker-compose up --build
   ```

3. **Kiểm tra ứng dụng**:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000`
   - Database: `localhost:5432`

4. **Deploy lên production**:
   - Cấu hình domain name và SSL certificate
   - Set up monitoring và logging
   - Thiết lập backup tự động

#### Kiến trúc Docker của SmarterChef:

```
┌─────────────────┐    ┌─────────────────┐
│   Nginx Proxy   │    │   Frontend      │
│   (Port 80/443) │◄──►│   (Next.js)     │
└─────────────────┘    │   (Port 3000)   │
         │              └─────────────────┘
         ▼                        │
┌─────────────────┐              ▼
│   Backend API   │    ┌─────────────────┐
│   (FastAPI)     │◄──►│   PostgreSQL    │
│   (Port 8000)   │    │   Database      │
└─────────────────┘    │   (Port 5432)   │
         │              └─────────────────┘
         ▼
┌─────────────────┐
│   Redis Cache   │
│   (Port 6379)   │
└─────────────────┘
```

#### Workflow Deployment:

1. **Development**: Sử dụng `docker-compose up` để test local
2. **Staging**: Deploy lên server staging để test trước khi production
3. **Production**: Deploy lên server production với SSL, monitoring, backup

### Docker Configuration

#### docker/Dockerfile.frontend
Dockerfile cho Next.js frontend application:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY frontend/package*.json ./
RUN npm ci --only=production

# Copy source code
COPY frontend/ ./
RUN npm run build

# Production stage
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### docker/Dockerfile.backend
Dockerfile cho FastAPI backend application:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY backend/ .

# Create non-root user
RUN useradd --create-home --shell /bin/bash app
USER app

# Expose port
EXPOSE 8000

# Run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### docker/docker-compose.yml
Orchestration cho toàn bộ hệ thống:

```yaml
version: '3.8'

services:
  # Database
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: smarterchef
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD:-password}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
    ports:
      - "5432:5432"
    networks:
      - smarterchef-network

  # Redis (for caching)
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - smarterchef-network

  # Backend API
  backend:
    build:
      context: .
      dockerfile: docker/Dockerfile.backend
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:${DB_PASSWORD:-password}@postgres:5432/smarterchef
      - REDIS_URL=redis://redis:6379
      - SECRET_KEY=${SECRET_KEY}
      - ENVIRONMENT=production
    depends_on:
      - postgres
      - redis
    volumes:
      - ./backend/ai/food_image/model.pt:/app/ai/food_image/model.pt
      - ./backend/ai/food_text/model.pkl:/app/ai/food_text/model.pkl
    networks:
      - smarterchef-network

  # Frontend
  frontend:
    build:
      context: .
      dockerfile: docker/Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8000
      - NODE_ENV=production
    depends_on:
      - backend
    networks:
      - smarterchef-network

  # Nginx (Reverse Proxy)
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./docker/nginx.conf:/etc/nginx/nginx.conf
      - ./docker/ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
    networks:
      - smarterchef-network

volumes:
  postgres_data:
  redis_data:

networks:
  smarterchef-network:
    driver: bridge
```

#### docker/nginx.conf
Cấu hình Nginx reverse proxy:

```nginx
events {
    worker_connections 1024;
}

http {
    upstream frontend {
        server frontend:3000;
    }

    upstream backend {
        server backend:8000;
    }

    server {
        listen 80;
        server_name localhost;

        # Frontend routes
        location / {
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Backend API routes
        location /api/ {
            proxy_pass http://backend/;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # Handle large file uploads
            client_max_body_size 10M;
        }

        # Health check
        location /health {
            proxy_pass http://backend/health;
        }
    }
}
```

### Environment Variables

#### .env.production
```plaintext
# Database
DB_PASSWORD=your_secure_password
DATABASE_URL=postgresql://postgres:your_secure_password@postgres:5432/smarterchef

# Backend
SECRET_KEY=your_jwt_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ENVIRONMENT=production

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Deployment Commands

#### Production Deployment
```bash
# Build for production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Database migration
docker-compose exec backend python -m alembic upgrade head

# View running services
docker-compose ps

# Scale services
docker-compose up --scale backend=3 --scale frontend=2
```

### Health Checks và Monitoring

#### Health Check Endpoints
- **Backend**: `GET /health` - Kiểm tra trạng thái API và database
- **Frontend**: `GET /api/health` - Kiểm tra trạng thái frontend
- **Database**: Connection test qua backend health check

#### Logging và Monitoring
```yaml
# Thêm vào docker-compose.yml
  # Monitoring
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./docker/prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana_data:/var/lib/grafana
```

### Backup và Recovery

#### Database Backup
```bash
# Backup
docker-compose exec postgres pg_dump -U postgres smarterchef > backup.sql

# Restore
docker-compose exec -T postgres psql -U postgres smarterchef < backup.sql
```

#### Volume Backup
```bash
# Backup volumes
docker run --rm -v smarterchef_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/postgres_backup.tar.gz /data
```