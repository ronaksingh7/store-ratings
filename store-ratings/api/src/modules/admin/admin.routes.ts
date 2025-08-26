import { Router } from "express";
import {
  getMetrics,
  createUser,
  createStore,
  listUsers,
  getUserDetail,
  listStoresAdmin
} from "./admin.controller";
import { requireAuth, requireRole } from "../../middleware/auth";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("ADMIN"));

// Dashboard metrics
adminRouter.get("/metrics", getMetrics);

// User management
adminRouter.post("/users", createUser);
adminRouter.get("/users", listUsers);
adminRouter.get("/users/:id", getUserDetail);

// Store management
adminRouter.post("/stores", createStore);
adminRouter.get("/users", requireAuth, requireRole("ADMIN"), listUsers);
adminRouter.get("/stores", requireAuth, requireRole("ADMIN"), listStoresAdmin);