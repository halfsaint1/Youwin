import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "./application";
import { contactSchema } from "./contact";
import { consultationSchema } from "./consultation";
export const application = zodResolver(applicationSchema);
export const contact = zodResolver(contactSchema);
export const consultation = zodResolver(consultationSchema);
