import { line, personal } from "./fields";
import { z } from "zod";

import { contactSubjects } from "./options";
export const contactSchema = z.object({
  ...personal,
  name: line("full name"),
  subject: z.enum(contactSubjects, { message: "Please choose a subject." }),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters.")
    .max(3000),
});

export type ContactValues = z.infer<typeof contactSchema>;

export function formatContactEmail(data: ContactValues) {
  return [
    "Contact Form Message",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}
