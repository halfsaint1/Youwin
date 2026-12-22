import { formHandler } from "@/lib/forms/submit";
import { contactSchema, formatContactEmail } from "@/lib/forms/contact";
export const POST = formHandler(
  contactSchema,
  formatContactEmail,
  (data) => "Contact form: " + data.subject + " — " + data.name,
);
