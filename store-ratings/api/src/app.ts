import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { authRouter } from "./modules/auth/auth.routes";
import { testRouter } from "./modules/test/test.routes";
import { adminRouter } from "./modules/admin/admin.routes";
import { storesRouter } from "./modules/stores/stores.routes";
import { ownerRouter } from "./modules/owner/owner.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    // Allow any localhost dev port (e.g., Vite 5173/5174/5175)
    if (/^http:\/\/localhost:\d+$/.test(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRouter);
app.use("/test", testRouter);
app.use("/admin", adminRouter);
app.use("/stores", storesRouter);
app.use("/owner", ownerRouter);
app.use(errorHandler);

// simple health route to verify server is alive
app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'api', time: new Date().toISOString() });
});

export default app;
