import { z } from "zod";

export const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters")
  .max(16, "Password must be at most 16 characters")
  .regex(/(?=.*[A-Z])/, "Must include at least one uppercase letter")
  .regex(/(?=.*[^A-Za-z0-9])/, "Must include at least one special character");

export const signupSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400).optional(),
  password: passwordSchema,
});
