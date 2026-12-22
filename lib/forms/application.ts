import { line, student } from "./fields";
import { applicationLevels, intakes } from "./options";
import { z } from "zod";

export const applicationSchema = z.object({
  ...student,
  fullName: line("full name"),
  highestQualification: line("highest qualification"),
  fieldOfStudy: line("field of study"),
  studyLevel: z.enum(applicationLevels, {
    message: "Please choose a study level.",
  }),
  intake: z.enum(intakes, { message: "Please choose a start timeline." }),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;

export function formatApplicationEmail(data: ApplicationValues) {
  return [
    "Student Application",
    "",
    `Full name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Country of residence: ${data.countryOfResidence}`,
    `Highest qualification: ${data.highestQualification}`,
    `Field of study: ${data.fieldOfStudy}`,
    `Preferred destination: ${data.destination}`,
    `Study level: ${data.studyLevel}`,
    `Intended start: ${data.intake}`,
    data.message ? `\nAdditional notes:\n${data.message}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
