import { formHandler } from "@/lib/forms/submit";
import {
  consultationSchema,
  formatConsultationEmail,
  formatConsultationSlot,
} from "@/lib/forms/consultation";
export const POST = formHandler(
  consultationSchema,
  formatConsultationEmail,
  (data) =>
    "Consultation request: " + data.name + " — " + formatConsultationSlot(data),
);
