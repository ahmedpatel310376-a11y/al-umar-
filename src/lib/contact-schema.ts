import { z } from "zod";

export const inquiryTypes = [
  "I Want to Sell Scrap",
  "I Want to Buy Material",
  "Business Partnership"
] as const;

export const materialTypes = [
  "Ferrous Scrap",
  "Non-Ferrous Scrap",
  "Aluminium Scrap",
  "Copper Scrap",
  "Brass Scrap",
  "Stainless Steel Scrap",
  "Electronic Scrap",
  "Industrial Scrap",
  "Plastic Scrap",
  "Paper Scrap",
  "Other"
] as const;

export const contactSchema = z.object({
  inquiryType: z.enum(inquiryTypes),
  companyName: z.string().min(2, "Company name is required").max(120),
  personName: z.string().min(2, "Person name is required").max(100),
  email: z.string().email("Enter a valid email"),
  countryCode: z.string().min(1, "Select a country code"),
  phone: z
    .string()
    .min(6, "Phone number is required")
    .max(20)
    .regex(/^[0-9\s-]+$/, "Digits only"),
  country: z.string().min(2, "Country is required").max(80),
  materialType: z.enum(materialTypes),
  estimatedQuantity: z.string().min(1, "Estimated quantity is required").max(60),
  message: z.string().min(10, "Please add a short message").max(1500),
  turnstileToken: z.string().optional()
});

export type ContactFormValues = z.infer<typeof contactSchema>;
