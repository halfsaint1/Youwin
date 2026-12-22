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

import { CheckCircle2, Send } from "lucide-react";

import { site } from "@/lib/site";
import type { ContactValues } from "@/lib/forms/contact";
import { contactSubjects } from "@/lib/forms/options";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: async (...args) => {
      const rules = await loadValidation();
      if (!rules) return validationUnavailable(setSubmitError);
      return rules.contact(...args);
    },
  });

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl border border-ink/12 bg-white p-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <SuccessHeading>Your message is on its way!</SuccessHeading>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Your message has been sent to our team at {site.formsEmail}.
          We&apos;ll get back to you as soon as possible.
        </p>
      </div>
    );
  }

  const onSubmit = async (data: ContactValues) => {
    setSubmitError(null);

    const error = await submitForm("contact", data);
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
      className="rounded-xl border border-ink/12 bg-white p-6 sm:p-10"
    >
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      <p className="eyebrow">Direct enquiry</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
        Send a message
      </h2>
      <FormNote />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name" error={errors.name?.message}>
          <Input
            required
            id="contact-name"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
        </Field>

        <Field
          label="Email"
          htmlFor="contact-email"
          error={errors.email?.message}
        >
          <Input
            required
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
        </Field>

        <Field
          label="Phone / WhatsApp"
          htmlFor="contact-phone"
          error={errors.phone?.message}
        >
          <Input
            required
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 800 000 0000"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            {...register("phone")}
          />
        </Field>

        <Field
          label="Subject"
          htmlFor="contact-subject"
          error={errors.subject?.message}
        >
          <SelectNative
            required
            defaultValue=""
            id="contact-subject"
            aria-invalid={!!errors.subject}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            {...register("subject")}
          >
            <option value="" disabled>
              What is this about?
            </option>
            {contactSubjects.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectNative>
        </Field>
      </div>

      <div className="mt-5">
        <Field
          label="Message"
          htmlFor="contact-message"
          error={errors.message?.message}
        >
          <Textarea
            maxLength={3000}
            required
            id="contact-message"
            placeholder="Tell us about your study abroad goals…"
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            {...register("message")}
          />
        </Field>
      </div>

      {submitError && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
        >
          {submitError}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-ink/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          We&apos;ll respond as quickly as we can — usually within one business
          day.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full shrink-0 px-7 sm:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send Message"}{" "}
          <Send className="size-4" aria-hidden />
        </Button>
      </div>
    </form>
  );
}
