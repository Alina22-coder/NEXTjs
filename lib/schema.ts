import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});
export type UserFormData = z.infer<typeof userSchema>;

export const carSchema = z.object({
  brand: z
    .string()
    .min(1, "Brand is required")
    .max(20, "Brand must be at most 20 characters long"),
  price: z
    .number()
    .min(0, "Price must be a positive number")
    .max(1000000, "Price must be less than 1,000,000"),
  year: z
    .number()
    .int()
    .min(1990, "Year must be 1990 or later")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
});
export type CarFormData = z.infer<typeof carSchema>;
