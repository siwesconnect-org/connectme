import { z } from "zod";

export const organizationRegisterSchema = z
  .object({
    organization_name: z.string().trim().min(1, "Organization name is required"),
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    phone_number: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number"),
    state: z.string().trim().min(1, "State is required"),
    city: z.string().trim().min(1, "City is required"),
    address: z.string().trim().min(1, "Address is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })
  .strict();

export const organizationGoogleAuthSchema = z
  .object({
    credential: z.string().trim().min(1, "Google sign-in failed. Please try again."),
    mode: z.enum(["register", "login"]),
  })
  .strict();

export const organizationProfileUpdateSchema = z
  .object({
    organization_name: z.string().trim().min(1, "Organization name is required"),
    phone_number: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number")
      .refine(
        (value) => value.replace(/\D/g, "").length <= 11,
        "Phone number must not be more than 11 digits"
      ),
    state: z.string().trim().min(1, "State is required"),
    city: z.string().trim().min(1, "City is required"),
    address: z.string().trim().min(1, "Address is required"),
  })
  .strict();

export const organizationLoginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  })
  .strict();

export const emailOnlySchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
  })
  .strict();

export const verifyEmailSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the six-digit verification code"),
  })
  .strict();

export const organizationPasswordResetSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the six-digit verification code"),
    new_password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password is too long"),
  })
  .strict();

export type OrganizationRegisterInput = z.infer<typeof organizationRegisterSchema>;
export type OrganizationGoogleAuthInput = z.infer<typeof organizationGoogleAuthSchema>;
export type OrganizationProfileUpdateInput = z.infer<typeof organizationProfileUpdateSchema>;
export type OrganizationLoginInput = z.infer<typeof organizationLoginSchema>;
export type EmailOnlyInput = z.infer<typeof emailOnlySchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type OrganizationPasswordResetInput = z.infer<typeof organizationPasswordResetSchema>;
