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

export const studentLoginSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
  })
  .strict();

export const studentProfileUpdateSchema = z
  .object({
    full_name: z.string().trim().min(1).optional(),
    phone_number: z.string().trim().min(1).optional(),
    institution: z.string().trim().min(1).optional(),
    department: z.string().trim().min(1).optional(),
    academic_level: z.string().trim().min(1).optional(),
    area_of_study: z.string().trim().min(1).optional(),
    preferred_location: z.string().trim().min(1).optional(),
    areas_of_interest: z.array(z.string().trim().min(1)).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field must be provided",
  });

export type StudentRegisterInput = z.infer<typeof studentRegisterSchema>;
export type StudentLoginInput = z.infer<typeof studentLoginSchema>;
export type StudentProfileUpdateInput = z.infer<typeof studentProfileUpdateSchema>;
