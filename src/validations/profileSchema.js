import { z } from "zod";

export const BIO_MAX_LENGTH = 150;

export const editProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.required")
    .max(50, "validation.nameMax"),
  username: z
    .string()
    .trim()
    .min(3, "validation.usernameMin")
    .max(30, "validation.usernameMax")
    .regex(/^[a-zA-Z0-9._]+$/, "validation.usernameFormat"),
  bio: z.string().max(BIO_MAX_LENGTH, "validation.bioMax"),
  is_private: z.boolean(),
});
