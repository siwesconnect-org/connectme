import { z } from "zod";

export const studentRegisterSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    full_name: z.string().trim().min(1, "Full name is required"),
    phone_number: z.string().trim().min(1, "Phone number is required"),
    institution: z.string().trim().min(1, "Institution is required"),
    department: z.string().trim().min(1, "Department is required"),
    academic_level: z.string().trim().min(1, "Academic level is required"),
    area_of_study: z.string().trim().min(1).optional(),
    preferred_location: z.string().trim().min(1).optional(),
    areas_of_interest: z.array(z.string().trim().min(1)).optional().default([]),
  })
  .strict();

export const studentGoogleAuthSchema = z
  .object({
    credential: z.string().trim().min(1, "Google sign-in failed. Please try again."),
    mode: z.enum(["register", "login"]),
  })
  .strict();

export const studentLoginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  })
  .strict();

export const studentProfileUpdateSchema = z
  .object({
    full_name: z.string().trim().min(1, "Full name is required").optional(),
    phone_number: z
      .string()
      .trim()
      .min(1, "Phone number is required")
      .refine(
        (value) => value.replace(/\D/g, "").length <= 11,
        "Phone number must not be more than 11 digits"
      )
      .optional(),
    institution: z.string().trim().min(1, "Institution is required").optional(),
    department: z.string().trim().min(1, "Department is required").optional(),
    academic_level: z.string().trim().min(1, "Academic level is required").optional(),
    area_of_study: z.string().trim().min(1, "Area of study is required").optional(),
    preferred_location: z.string().trim().min(1, "Preferred location is required").optional(),
    areas_of_interest: z
      .array(z.string().trim().min(1))
      .min(1, "Select at least one area of interest")
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field must be provided",
  });

export const studentEmailOnlySchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
  })
  .strict();

export const studentVerifyEmailSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the six-digit verification code"),
  })
  .strict();

export const studentPasswordResetSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    code: z.string().trim().regex(/^\d{6}$/, "Enter the six-digit verification code"),
    new_password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password is too long"),
  })
  .strict();

export type StudentRegisterInput = z.infer<typeof studentRegisterSchema>;
export type StudentGoogleAuthInput = z.infer<typeof studentGoogleAuthSchema>;
export type StudentLoginInput = z.infer<typeof studentLoginSchema>;
export type StudentProfileUpdateInput = z.infer<typeof studentProfileUpdateSchema>;
export type StudentEmailOnlyInput = z.infer<typeof studentEmailOnlySchema>;
export type StudentVerifyEmailInput = z.infer<typeof studentVerifyEmailSchema>;
export type StudentPasswordResetInput = z.infer<typeof studentPasswordResetSchema>;
