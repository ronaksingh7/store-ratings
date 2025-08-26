import { Router } from "express";
import { requireAuth, requireRole, AuthRequest } from "../../middleware/auth";

export const testRouter = Router();

// Any logged-in user
testRouter.get("/me", requireAuth, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});

// Only admins
testRouter.get("/admin-only", requireAuth, requireRole("ADMIN"), (req, res) => {
  res.json({ message: "Welcome Admin!" });
});
