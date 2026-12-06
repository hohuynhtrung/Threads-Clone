import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "validation.required"),
  password: z.string().min(1, "validation.required"),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "validation.usernameMin")
      .max(30, "validation.usernameMax")
      .regex(/^[a-zA-Z0-9._]+$/, "validation.usernameFormat"),
    email: z
      .string()
      .trim()
      .min(1, "validation.required")
      .email("validation.emailInvalid"),
    password: z.string().min(8, "validation.passwordMin"),
    password_confirmation: z.string().min(1, "validation.required"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "validation.passwordMismatch",
  });

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "validation.required")
    .email("validation.emailInvalid"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "validation.passwordMin"),
    password_confirmation: z.string().min(1, "validation.required"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "validation.passwordMismatch",
  });
