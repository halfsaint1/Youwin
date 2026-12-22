import { z } from "zod";
import { destinationOptions } from "./options";
export const line = (label: string) =>
  z
    .string()
    .trim()
    .min(2, "Please enter your " + label + ".")
    .max(150)
    .regex(/^[^\r\n]+$/, "Please use one line.");
export const personal = {
  website: z.string().optional(),
  email: z
    .string()
    .trim()
    .max(254)
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(32)
    .refine(
      (v) =>
        /^\+?[\d ()-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, "")),
      "Enter a phone number with 7 to 15 digits.",
    ),
};
export const student = {
  ...personal,
  countryOfResidence: line("country of residence"),
  destination: z.enum(destinationOptions, {
    message: "Please choose a destination.",
  }),
  message: z.string().trim().max(3000).optional(),
};
