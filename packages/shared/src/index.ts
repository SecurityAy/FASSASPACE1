import { z } from "zod";

const emailSchema = z.string().trim().email().max(254).transform((email) => email.toLowerCase());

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

export const departmentSlugSchema = z.enum(departmentSlugs);
export type DepartmentSlug = z.infer<typeof departmentSlugSchema>;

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

export const contactMailResponseSchema = z.object({
  accepted: z.literal(true),
});

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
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
  department_slug: departmentSlugSchema,
  level: z.enum(["100", "200", "300", "400"]),
});

export const sessionTokensSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  expires_in: z.number(),
  expires_at: z.number().nullable(),
  token_type: z.string().min(1),
});

export const authResultSchema = z
  .object({
    session: sessionTokensSchema.nullable(),
    needsConfirmation: z.boolean(),
  })
  .refine((result) => result.needsConfirmation === (result.session === null), {
    message: "Confirmation state must match session availability.",
  });

export const apiErrorSchema = z.object({
  error: z.object({ message: z.string() }),
});

export const currentUserSchema = z.object({
  user: z.object({
    id: z.string().uuid(),
    email: z.string().email().nullable(),
    email_confirmed_at: z.string().nullable(),
  }),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
export type SessionTokens = z.infer<typeof sessionTokensSchema>;
export type AuthResult = z.infer<typeof authResultSchema>;
export type CurrentUser = z.infer<typeof currentUserSchema>;
