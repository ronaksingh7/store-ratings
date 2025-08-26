import { Router } from "express";
import { listStores, upsertRating } from "./stores.controller";
import { requireAuth } from "../../middleware/auth";

export const storesRouter = Router();

storesRouter.get("/", requireAuth, listStores);
storesRouter.put("/:id/rating", requireAuth, upsertRating);
