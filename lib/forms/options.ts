import { studyAbroadNav } from "@/lib/site";
export const destinationOptions = [
  ...studyAbroadNav.map((d) => (d.label === "United States" ? "USA" : d.label)),
  "Other / Not sure yet",
];
const levels = [
  "Undergraduate (Bachelor’s)",
  "Postgraduate (Master’s)",
  "Doctorate (PhD)",
  "Diploma / Foundation",
];
export const applicationLevels = [...levels, "Other"];
export const consultationLevels = [...levels, "Not sure yet"];
export const intakes = [
  "As soon as possible",
  "Within 6 months",
  "Within 12 months",
  "Just exploring",
];
export const consultationFocus = [
  "University & course selection",
  "Application support",
  "Student visa guidance",
  "Scholarships & funding",
  "General study abroad advice",
];
export const contactSubjects = [
  "General enquiry",
  "Admissions & applications",
  "Student visa support",
  "Scholarships",
  "Partnerships",
] as const;

export const meetingMethods = [
  "Phone call",
  "WhatsApp call",
  "Video call",
] as const;
