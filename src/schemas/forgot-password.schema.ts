import { z } from "zod";

export const emailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email("Invalid email format")),
});

export const codeSchema = z.object({
  resetCode: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
});

export const newPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((d) => d.newPassword === d.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type EmailData = z.infer<typeof emailSchema>;
export type CodeData = z.infer<typeof codeSchema>;
export type NewPasswordData = z.infer<typeof newPasswordSchema>;