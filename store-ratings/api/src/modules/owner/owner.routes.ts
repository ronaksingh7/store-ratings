import { Router } from "express";
import { getOwnerRatings } from "./owner.controller";
import { requireAuth, requireRole } from "../../middleware/auth";

export const ownerRouter = Router();

ownerRouter.use(requireAuth, requireRole("STORE_OWNER"));

ownerRouter.get("/ratings", getOwnerRatings);
