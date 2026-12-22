"use client";
import {
  submitForm,
  loadValidation,
  validationUnavailable,
  SuccessHeading,
  FormNote,
  Field,
} from "./form-utils";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  Download,
  Phone,
  Video,
} from "lucide-react";

import { site } from "@/lib/site";
import {
  destinationOptions,
  consultationLevels as studyLevels,
  consultationFocus,
} from "@/lib/forms/options";
import {
  BOOKING_TIMEZONE_LABEL,
  SLOT_MINUTES,
  isBookableSlot,
  bookableDates,
  calendarStamp,
  formatDateLong,
  formatTime,
  slotInstant,
} from "@/lib/booking";
import type { ConsultationValues } from "@/lib/forms/consultation";
import { meetingMethods } from "@/lib/forms/options";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";
import { WhatsAppIcon } from "@/components/social-icons";
import {
  DateTimePicker,
  localTimeFor,
} from "@/components/booking/date-time-picker";

const methodIcons = {
  "Phone call": Phone,
  "WhatsApp call": WhatsAppIcon,
  "Video call": Video,
} as const;

const steps = ["Date & time", "Your details"] as const;

function calendarLinks(date: string, time: string, method: string) {
  const start = slotInstant(date, time);
  if (!start) return null;
  const end = new Date(start.getTime() + SLOT_MINUTES * 60_000);
  const title = "Requested YouWin free study abroad consultation";
  const details = `Requested ${method.toLowerCase()} with YouWin Educational Consulting. Our team will contact you to confirm. Questions: ${site.whatsapp} or ${site.email}.`;

  const google = `https://calendar.google.com/calendar/render?${new URLSearchParams(
    {
      action: "TEMPLATE",
      text: title,
      dates: `${calendarStamp(start)}/${calendarStamp(end)}`,
      details,
    },
  )}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//YouWin Educational Consulting//Consultation//EN",
    "BEGIN:VEVENT",
    "STATUS:TENTATIVE",
    `UID:${calendarStamp(start)}-${Math.random().toString(36).slice(2)}@youwinconsult.com`,
    `DTSTAMP:${calendarStamp(new Date())}`,
    `DTSTART:${calendarStamp(start)}`,
    `DTEND:${calendarStamp(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details.replace(/,/g, "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return {
    google,
    ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
  };
}

function SummaryPanel({
  date,
  time,
  method,
}: {
  date: string;
  time: string;
  method?: string;
}) {
  const local = date && time ? localTimeFor(date, time) : null;
  return (
    <aside className="flex flex-col justify-between border-b border-ink/10 bg-cream p-6 text-ink sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
      <div>
        <p className="eyebrow">Consultation Summary</p>

        <dl
          aria-live="polite"
          className="mt-5 divide-y divide-ink/10 border-y border-ink/10 text-sm"
        >
          <div className="py-3.5">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Date
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              {date ? formatDateLong(date) : "Not selected yet"}
            </dd>
          </div>
          <div className="py-3.5">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Time · Lagos (WAT)
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              {time ? formatTime(time) : "Not selected yet"}
              {local && (
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {local}
                </span>
              )}
            </dd>
          </div>
          <div className="py-3.5">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Meeting format
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              {method || "Phone, WhatsApp or video"}
            </dd>
          </div>
          <div className="hidden py-3.5 lg:block">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Session fee
            </dt>
            <dd className="mt-1 font-semibold text-ink">
              Free first consultation
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 hidden border-t border-ink/10 pt-6 text-sm lg:block">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Speak with an adviser directly
        </p>
        <div className="mt-3 flex flex-col items-start gap-2">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="size-4" aria-hidden />
            WhatsApp {site.whatsapp}
          </a>
          <a
            href={`tel:${site.phones[0].replaceAll(" ", "")}`}
            className="text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
          >
            {site.phones[0]}
          </a>
        </div>
      </div>
    </aside>
  );
}

export function BookConsultationForm() {
  const [now, setNow] = useState<Date | null>(null);
  const [step, setStep] = useState<0 | 1>(0);
  const [booked, setBooked] = useState<ConsultationValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 30000);
    window.addEventListener("focus", update);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationValues>({
    resolver: async (...args) => {
      const rules = await loadValidation();
      if (!rules) return validationUnavailable(setSubmitError);
      return rules.consultation(...args);
    },
    defaultValues: {
      destination: "",
      studyLevel: "",
      focus: "",
      consultationDate: "",
      consultationTime: "",
      countryOfResidence: "Nigeria",
    },
  });

  const date = watch("consultationDate");
  const time = watch("consultationTime");
  const method = watch("contactMethod");

  const expired = !!(now && date && time && !isBookableSlot(date, time, now));
  useEffect(() => {
    if (expired && !booked && !isSubmitting) {
      setStep(0);
      setValue("consultationTime", "");
      setSubmitError(
        "Your selected time has expired. Please choose another time.",
      );
    }
  }, [expired, booked, isSubmitting, setValue]);
  const onSubmit = async (data: ConsultationValues) => {
    setSubmitError(null);
    const error = await submitForm("consultation", data);
    if (error) {
      setSubmitError(error);
      setNow(new Date());
      return;
    }
    setBooked(data);
  };

  const goToDetails = async () => {
    const ok = await trigger(["consultationDate", "consultationTime"]);
    if (ok) {
      setStep(1);
      requestAnimationFrame(() =>
        document.getElementById("booking-details")?.focus(),
      );
    }
  };

  if (booked) {
    const links = calendarLinks(
      booked.consultationDate,
      booked.consultationTime,
      booked.contactMethod,
    );
    const local = localTimeFor(
      booked.consultationDate,
      booked.consultationTime,
    );
    return (
      <div className="overflow-hidden rounded-xl border border-ink/12 bg-white">
        <div className="grid lg:grid-cols-[20rem_1fr]">
          <SummaryPanel
            date={booked.consultationDate}
            time={booked.consultationTime}
            method={booked.contactMethod}
          />
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center sm:px-12">
            <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
              <CheckCircle2 className="size-7" aria-hidden />
            </span>
            <SuccessHeading>
              Request received, {booked.name.split(" ")[0]}!
            </SuccessHeading>
            <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
              We&apos;ve received your request for{" "}
              <strong className="font-semibold text-ink">
                {formatDateLong(booked.consultationDate)} at{" "}
                {formatTime(booked.consultationTime)}
              </strong>{" "}
              ({BOOKING_TIMEZONE_LABEL}
              {local ? `, ${local}` : ""}). Our team will contact you on{" "}
              {booked.phone} to confirm your{" "}
              {booked.contactMethod.toLowerCase()}.
            </p>
            {links && (
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <a
                    href={links.google}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CalendarPlus aria-hidden /> Add to Google Calendar
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={links.ics} download="youwin-consultation.ics">
                    <Download aria-hidden /> Download calendar file
                  </a>
                </Button>
              </div>
            )}
            <p className="mt-8 text-sm text-muted-foreground">
              Need to change something?{" "}
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand underline-offset-4 hover:underline"
              >
                Message us on WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onFocusCapture={() => void loadValidation()}
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      className="overflow-hidden rounded-xl border border-ink/12 bg-white"
    >
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      <input type="hidden" {...register("consultationDate")} />
      <input type="hidden" {...register("consultationTime")} />

      <div className="grid lg:grid-cols-[20rem_1fr]">
        <SummaryPanel date={date} time={time} method={method} />

        <div className="min-w-0 p-4 min-[370px]:p-6 sm:p-8 lg:p-11">
          <ol
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-ink/10 pb-5"
            aria-label="Booking steps"
          >
            {steps.map((label, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    aria-current={active ? "step" : undefined}
                    className={cn(
                      "flex items-center gap-2 text-sm font-semibold",
                      active
                        ? "text-ink"
                        : done
                          ? "text-brand"
                          : "text-muted-foreground",
                    )}
                  >
                    <span className="text-xs font-bold tabular-nums">
                      {done ? (
                        <Check className="size-4 text-brand" aria-hidden />
                      ) : (
                        `0${i + 1}`
                      )}
                    </span>
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-7">
            {step === 0 ? (
              <>
                <h2
                  tabIndex={-1}
                  className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  Choose a date and time
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Pick the slot that suits you best. Our team will contact you
                  directly to confirm.
                </p>
                {submitError && (
                  <p role="alert" className="mt-3 text-destructive">
                    {submitError}
                  </p>
                )}
                <div className="mt-7">
                  {now ? (
                    <DateTimePicker
                      now={now}
                      availableDates={bookableDates(now)}
                      date={date}
                      time={time}
                      onDateChange={(next) => {
                        setSubmitError(null);
                        setValue("consultationDate", next, {
                          shouldValidate: false,
                        });
                        setValue("consultationTime", "", {
                          shouldValidate: false,
                        });
                      }}
                      onTimeChange={(next) => {
                        setSubmitError(null);
                        setValue("consultationTime", next, {
                          shouldValidate: true,
                        });
                      }}
                      timeError={
                        errors.consultationDate?.message ??
                        errors.consultationTime?.message
                      }
                    />
                  ) : (
                    <p role="status" className="min-h-64">
                      Loading dates…
                    </p>
                  )}
                </div>
                <div className="mt-8 flex flex-col-reverse gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Prefer to talk now?{" "}
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand underline-offset-4 hover:underline"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </p>
                  <Button
                    type="button"
                    size="lg"
                    onClick={goToDetails}
                    disabled={!date || !time}
                    className="w-full px-7 sm:w-auto"
                  >
                    Continue <ArrowRight aria-hidden />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h2
                  id="booking-details"
                  tabIndex={-1}
                  className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  Tell us about yourself
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  This helps us match you with the right adviser before your
                  call.
                </p>

                <FormNote />
                <fieldset className="mt-7">
                  <legend className="text-sm font-medium text-ink">
                    How would you like to meet?
                  </legend>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                    {meetingMethods.map((option) => {
                      const Icon = methodIcons[option];
                      const selected = method === option;
                      return (
                        <label
                          key={option}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3.5 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                            selected
                              ? "border-brand bg-brand-soft text-brand"
                              : "border-ink/15 bg-white text-ink hover:border-brand/50 hover:bg-cream",
                          )}
                        >
                          <input
                            type="radio"
                            required
                            aria-describedby={
                              errors.contactMethod ? "meeting-error" : undefined
                            }
                            value={option}
                            className="sr-only"
                            {...register("contactMethod")}
                          />
                          <Icon
                            className="size-4 shrink-0 text-brand"
                            aria-hidden
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                  {errors.contactMethod && (
                    <p
                      id="meeting-error"
                      role="alert"
                      className="mt-2 text-xs font-medium text-destructive"
                    >
                      {errors.contactMethod.message}
                    </p>
                  )}
                </fieldset>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    htmlFor="booking-name"
                    error={errors.name?.message}
                  >
                    <Input
                      required
                      id="booking-name"
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={!!errors.name}
                      aria-describedby={
                        errors.name ? "booking-name-error" : undefined
                      }
                      {...register("name")}
                    />
                  </Field>
                  <Field
                    label="Email"
                    htmlFor="booking-email"
                    error={errors.email?.message}
                  >
                    <Input
                      required
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "booking-email-error" : undefined
                      }
                      {...register("email")}
                    />
                  </Field>
                  <Field
                    label="Phone / WhatsApp"
                    htmlFor="booking-phone"
                    error={errors.phone?.message}
                  >
                    <Input
                      required
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+234 800 000 0000"
                      aria-invalid={!!errors.phone}
                      aria-describedby={
                        errors.phone ? "booking-phone-error" : undefined
                      }
                      {...register("phone")}
                    />
                  </Field>
                  <Field
                    label="Country of residence"
                    htmlFor="booking-country"
                    error={errors.countryOfResidence?.message}
                  >
                    <Input
                      required
                      id="booking-country"
                      autoComplete="country-name"
                      placeholder="e.g. Nigeria"
                      aria-invalid={!!errors.countryOfResidence}
                      aria-describedby={
                        errors.countryOfResidence
                          ? "booking-country-error"
                          : undefined
                      }
                      {...register("countryOfResidence")}
                    />
                  </Field>
                  <Field
                    label="Preferred destination"
                    htmlFor="booking-destination"
                    error={errors.destination?.message}
                  >
                    <SelectNative
                      required
                      id="booking-destination"
                      aria-invalid={!!errors.destination}
                      aria-describedby={
                        errors.destination
                          ? "booking-destination-error"
                          : undefined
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
                    htmlFor="booking-level"
                    error={errors.studyLevel?.message}
                  >
                    <SelectNative
                      required
                      id="booking-level"
                      aria-invalid={!!errors.studyLevel}
                      aria-describedby={
                        errors.studyLevel ? "booking-level-error" : undefined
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
                  <div className="sm:col-span-2">
                    <Field
                      label="What do you need help with?"
                      htmlFor="booking-focus"
                      error={errors.focus?.message}
                    >
                      <SelectNative
                        required
                        id="booking-focus"
                        aria-invalid={!!errors.focus}
                        aria-describedby={
                          errors.focus ? "booking-focus-error" : undefined
                        }
                        {...register("focus")}
                      >
                        <option value="" disabled>
                          Choose a focus area
                        </option>
                        {consultationFocus.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </SelectNative>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field
                      label="Your goals or questions"
                      htmlFor="booking-message"
                      optional
                      error={errors.message?.message}
                    >
                      <Textarea
                        maxLength={3000}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "booking-message-error" : undefined
                        }
                        id="booking-message"
                        className="min-h-24"
                        placeholder="Tell us about your results, budget, timeline, or anything you'd like to discuss…"
                        {...register("message")}
                      />
                    </Field>
                  </div>
                </div>

                {(submitError || errors.consultationTime) && (
                  <p
                    className="mt-6 rounded-xl bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive"
                    role="alert"
                  >
                    {submitError ?? errors.consultationTime?.message}
                  </p>
                )}

                <div className="mt-8 flex flex-col-reverse gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={isSubmitting}
                    onClick={() => {
                      setNow(new Date());
                      setStep(0);
                      requestAnimationFrame(() =>
                        document
                          .querySelector<HTMLElement>(
                            "#booking form h2[tabindex]",
                          )
                          ?.focus(),
                      );
                    }}
                  >
                    <ArrowLeft aria-hidden /> Change date &amp; time
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full px-7 sm:w-auto"
                  >
                    {isSubmitting ? "Sending…" : "Request consultation"}
                    {!isSubmitting && <ArrowRight aria-hidden />}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
