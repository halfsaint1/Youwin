"use client";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { Label } from "./ui/label";
export function Field({
  label,
  htmlFor,
  optional,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 content-start min-w-0">
      <Label
        htmlFor={htmlFor}
        className="text-[0.86rem] font-semibold text-ink"
      >
        {label}
        {optional && (
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">
            (optional)
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p
          role="alert"
          id={htmlFor + "-error"}
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
export function FormNote() {
  return (
    <p className="my-5 rounded-xl border border-ink/8 bg-cream/80 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
      All fields are required unless marked optional. Your details go directly
      to YouWin by email.{" "}
      <a
        className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
        href={"mailto:" + site.email}
      >
        {site.email}
      </a>
    </p>
  );
}
export function SuccessHeading({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div role="status">
      <h2
        tabIndex={-1}
        className="mt-6 text-3xl text-brand tracking-tight"
        ref={ref}
      >
        {children}
      </h2>
    </div>
  );
}
export async function submitForm(endpoint: string, data: object) {
  const failure =
    "We couldn’t verify delivery. Check your connection and try again.";
  try {
    const response = await fetch("/api/" + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = await response.json();
    if (response.ok && payload.success === true) return null;
    return typeof payload.error === "string" ? payload.error : failure;
  } catch {
    return failure;
  }
}

// Keep the full validation library off the initial route. Fetch it on first focus or submission.
export function loadValidation() {
  return import("@/lib/forms/resolvers").catch(() => null);
}

export function validationUnavailable(report: (message: string) => void) {
  report(
    "We couldn’t load the form checks. Check your connection and try again.",
  );
  return { values: {}, errors: { root: { type: "load" } } } as const;
}
