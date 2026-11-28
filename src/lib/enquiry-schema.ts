import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max, `Must be under ${max} characters`).optional().or(z.literal(""));

export const enquirySchema = z.object({
  enquiry_type: z.enum(["construction", "paints"], { message: "Choose an enquiry type" }),
  full_name: z.string().trim().min(2, "Please enter your full name").max(100, "Name must be under 100 characters"),
  mobile: z.string().trim().regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid mobile number"),
  email: z.string().trim().max(255).email("Enter a valid email").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please add a short message").max(1000, "Message must be under 1000 characters"),
  project_type: optional(100),
  project_location: optional(150),
  product_category: optional(100),
  quantity: optional(150),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
