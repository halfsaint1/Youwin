"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm({ id = "newsletter-email" }: { id?: string }) {
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (subscribed) {
    return (
      <p className="flex items-center gap-2 rounded-md bg-brand-soft px-5 py-3 text-sm font-medium text-brand">
        <CheckCircle2 className="size-4" aria-hidden />
        Send the draft in your email app to request updates.
      </p>
    );
  }

  return (
    <form
      noValidate
      className="w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem(
          "email",
        ) as HTMLInputElement;
        if (!input.checkValidity()) {
          setError("Please enter a valid email address.");
          input.focus();
          return;
        }
        // No backend yet — open a prefilled email to the YouWin inbox.
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
          "Newsletter subscription",
        )}&body=${encodeURIComponent(
          `Please subscribe ${input.value} to the YouWin newsletter.`,
        )}`;
        setSubscribed(true);
      }}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <Input
          id={id}
          name="email"
          type="email"
          required
          placeholder="Enter your email address"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={() => setError(null)}
          className="min-w-0 flex-1 h-12 rounded-md bg-white px-5"
        />
        <Button type="submit" size="lg" className="h-12 w-full shrink-0 sm:w-auto">
          Request by email <ArrowRight className="size-4" aria-hidden />
        </Button>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 pl-5 text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </form>
  );
}
