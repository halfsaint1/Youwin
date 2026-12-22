"use client";
import {
  submitForm,
  loadValidation,
  validationUnavailable,
  SuccessHeading,
  FormNote,
  Field,
} from "./form-utils";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { ArrowRight, CheckCircle2 } from "lucide-react";

import { site } from "@/lib/site";
import {
  destinationOptions,
  applicationLevels as studyLevels,
  intakes,
} from "@/lib/forms/options";
import type { ApplicationValues } from "@/lib/forms/application";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";

export function ApplicationForm() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationValues>({
    resolver: async (...args) => {
      const rules = await loadValidation();
      if (!rules) return validationUnavailable(setSubmitError);
      return rules.application(...args);
    },
    defaultValues: { destination: "", studyLevel: "", intake: "" },
  });

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-ink/12 bg-white px-8 py-14 text-center sm:px-12">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <SuccessHeading>Application submitted</SuccessHeading>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Your details have been sent to our admissions team at{" "}
          {site.formsEmail}. We will review your application and follow up with
          next steps.
        </p>
      </div>
    );
  }

  const onSubmit = async (data: ApplicationValues) => {
    setSubmitError(null);

    const error = await submitForm("application", data);
    if (error) {
      setSubmitError(error);
      return;
    }
    setSent(true);
  };

  return (
    <form
      onFocusCapture={() => void loadValidation()}
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      className="overflow-hidden rounded-xl border border-ink/12 bg-white"
    >
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />

      <div className="border-b border-ink/10 bg-cream px-5 py-6 sm:px-10 sm:py-7">
        <p className="eyebrow">Student Application</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Tell us about yourself and your study goals. Our team will review your
          details and guide you toward the right university, course, and visa
          pathway.
        </p>
      </div>

      <div className="space-y-8 p-5 sm:p-10">
        <FormNote />

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2 border-b border-ink/10 pb-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand tabular-nums">
              01 · Applicant
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Personal details
            </h2>
          </div>
          <Field
            label="Full name"
            htmlFor="app-name"
            error={errors.fullName?.message}
          >
            <Input
              required
              id="app-name"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "app-name-error" : undefined}
              {...register("fullName")}
            />
          </Field>
          <Field
            label="Email"
            htmlFor="app-email"
            error={errors.email?.message}
          >
            <Input
              required
              id="app-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "app-email-error" : undefined}
              {...register("email")}
            />
          </Field>
          <Field
            label="Phone / WhatsApp"
            htmlFor="app-phone"
            error={errors.phone?.message}
          >
            <Input
              required
              id="app-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+234 800 000 0000"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "app-phone-error" : undefined}
              {...register("phone")}
            />
          </Field>
          <Field
            label="Country of residence"
            htmlFor="app-country"
            error={errors.countryOfResidence?.message}
          >
            <Input
              required
              id="app-country"
              autoComplete="country-name"
              placeholder="e.g. Nigeria"
              aria-invalid={!!errors.countryOfResidence}
              aria-describedby={
                errors.countryOfResidence ? "app-country-error" : undefined
              }
              {...register("countryOfResidence")}
            />
          </Field>
          <div className="sm:col-span-2 mt-4 border-b border-ink/10 pb-3 pt-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand tabular-nums">
              02 · Academics
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Study plans
            </h2>
          </div>
          <Field
            label="Highest qualification"
            htmlFor="app-qualification"
            error={errors.highestQualification?.message}
          >
            <Input
              required
              id="app-qualification"
              placeholder="e.g. B.Sc. Accounting"
              aria-invalid={!!errors.highestQualification}
              aria-describedby={
                errors.highestQualification
                  ? "app-qualification-error"
                  : undefined
              }
              {...register("highestQualification")}
            />
          </Field>
          <Field
            label="Field of study"
            htmlFor="app-field"
            error={errors.fieldOfStudy?.message}
          >
            <Input
              required
              id="app-field"
              placeholder="e.g. Business, Nursing, Computer Science"
              aria-invalid={!!errors.fieldOfStudy}
              aria-describedby={
                errors.fieldOfStudy ? "app-field-error" : undefined
              }
              {...register("fieldOfStudy")}
            />
          </Field>
          <Field
            label="Preferred destination"
            htmlFor="app-destination"
            error={errors.destination?.message}
          >
            <SelectNative
              required
              id="app-destination"
              aria-invalid={!!errors.destination}
              aria-describedby={
                errors.destination ? "app-destination-error" : undefined
              }
              {...register("destination")}
            >
              <option value="" disabled>
                Choose a destination
              </option>
              {destinationOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectNative>
          </Field>
          <Field
            label="Study level"
            htmlFor="app-level"
            error={errors.studyLevel?.message}
          >
            <SelectNative
              required
              id="app-level"
              aria-invalid={!!errors.studyLevel}
              aria-describedby={
                errors.studyLevel ? "app-level-error" : undefined
              }
              {...register("studyLevel")}
            >
              <option value="" disabled>
                Choose a level
              </option>
              {studyLevels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectNative>
          </Field>
          <Field
            label="Intended start"
            htmlFor="app-intake"
            error={errors.intake?.message}
          >
            <SelectNative
              required
              id="app-intake"
              aria-invalid={!!errors.intake}
              aria-describedby={errors.intake ? "app-intake-error" : undefined}
              {...register("intake")}
            >
              <option value="" disabled>
                Choose a timeline
              </option>
              {intakes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectNative>
          </Field>
          <div className="sm:col-span-2 ">
            <Field
              label="Anything else we should know?"
              htmlFor="app-message"
              optional
              error={errors.message?.message}
            >
              <Textarea
                maxLength={3000}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "app-message-error" : undefined
                }
                id="app-message"
                className="min-h-24"
                placeholder="Scholarships, questions, or special circumstances…"
                {...register("message")}
              />
            </Field>
          </div>
        </div>

        {submitError && (
          <p
            className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
            role="alert"
          >
            {submitError}
          </p>
        )}

        <div className="flex flex-col gap-4 border-t border-ink/8 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
            Free review. No hidden costs. We respond with honest next steps.
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full shrink-0 px-7 sm:w-auto"
          >
            {isSubmitting ? "Sending…" : "Submit Application"}{" "}
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </div>
    </form>
  );
}
