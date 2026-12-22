import { formHandler } from "@/lib/forms/submit";
import {
  applicationSchema,
  formatApplicationEmail,
} from "@/lib/forms/application";
export const POST = formHandler(
  applicationSchema,
  formatApplicationEmail,
  (data) => "Student application: " + data.fullName,
);
