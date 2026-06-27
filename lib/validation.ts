import { z } from "zod";

/**
 * Server-side validation for the order form. Runs on every submission —
 * the browser can be bypassed, so this is the real gate.
 */
export const orderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name.")
    .max(80, "That name looks a little long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .email("Please enter a valid email address.")
    .max(120),
  phone: z
    .string()
    .trim()
    .max(40, "That phone number looks too long.")
    .optional()
    .or(z.literal("")),
  piece: z
    .string()
    .trim()
    .min(1, "Please choose which piece you'd like.")
    .max(80),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(50, "For larger orders, please mention it in your message."),
  message: z
    .string()
    .trim()
    .max(2000, "Please keep your message under 2000 characters.")
    .optional()
    .or(z.literal("")),
});

export type OrderInput = z.infer<typeof orderSchema>;
