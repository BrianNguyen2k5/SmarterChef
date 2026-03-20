import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import routes from "./src/routes/index.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware để parse JSON
app.use(express.json());

// ✅ Middleware CORS cho FE port 3001
app.use(cors({
  origin: "http://localhost:3001",
  credentials: true,
}));

// Routes chính
app.use("/api", routes);

// Log các route
if (routes.stack) {
  routes.stack
    .filter(r => r.route)
    .forEach(r => {
      const methods = Object.keys(r.route.methods).join(', ').toUpperCase();
      console.log(`[API] ${methods} /api${r.route.path}`);
    });
}

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});