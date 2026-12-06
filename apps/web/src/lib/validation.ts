import { z } from "zod";

export const departmentSlugs = [
  "archaeology-anthropology",
  "botany",
  "chemistry",
  "geology",
  "mathematics",
  "microbiology",
  "physics",
  "statistics",
  "zoology",
] as const;

export type DepartmentSlug = (typeof departmentSlugs)[number];

const emailSchema = z.string().trim().email().max(254).transform((email) => email.toLowerCase());

export const contactCategories = [
  "General enquiry",
  "Feedback",
  "Suggestion",
  "Welfare concern",
  "Academic issue",
  "Other",
] as const;

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: emailSchema,
  matric_number: z.string().trim().max(32).nullable().optional(),
  category: z.enum(contactCategories),
  subject: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .refine((subject) => !/[\r\n]/.test(subject), "Enter the subject on one line."),
  message: z.string().trim().min(10).max(5000),
});

export const signUpSchema = z.object({
  email: emailSchema,
  password: z.string().min(8).max(128),
  full_name: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .refine((name) => name.split(/\s+/).length >= 2, "Enter your first and last name."),
  department_slug: z.enum(departmentSlugs),
  level: z.enum(["100", "200", "300", "400"]),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
