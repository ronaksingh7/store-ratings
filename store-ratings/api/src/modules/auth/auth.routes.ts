import { Router } from "express";
import { signup, login } from "./auth.controller";
import { changePassword } from "./changePassword.controller";
import { requireAuth } from "../../middleware/auth";
import { AuthRequest } from "../../middleware/auth";


export const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/change-password", requireAuth, changePassword);
authRouter.get("/me", requireAuth, (req: AuthRequest, res) => {
  res.json(req.user); // { id, role } from JWT
});
authRouter.post("/logout", (req, res) => {
  res.clearCookie("access_token", { sameSite: "lax", secure: false });
  res.json({ message: "Logged out" });
});
