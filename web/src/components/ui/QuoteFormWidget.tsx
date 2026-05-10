"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { quote as quoteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

const schema = z.object({
  name: z.string().min(1, quoteContent.error.name.required),
  phone: z
    .string()
    .min(1, quoteContent.error.phone.required)
    .regex(/^\+?[\d\s\-(). ]{7,}$/, quoteContent.error.phone.pattern),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal("")),
  service: z.string().min(1, quoteContent.error.service.required),
  postcode: z.string().min(1, quoteContent.error.postcode.required),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface QuoteFormWidgetProps {
  className?: string;
  onSuccess?: () => void;
}

export function QuoteFormWidget({ className, onSuccess }: QuoteFormWidgetProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormValues) {
    setStatus("submitting");
    try {
      // TODO: wire to /api/quote endpoint (backend_developer)
      await new Promise((resolve) => setTimeout(resolve, 800));
      track("quote_form_submitted", { service: data.service });
      setStatus("success");
      reset();
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="alert"
        aria-live="polite"
        className={cn(
          "flex flex-col items-center text-center gap-[var(--space-4)] p-[var(--space-8)] rounded-[var(--radius-card)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]",
          className
        )}
      >
        <CheckCircle size={48} strokeWidth={1.5} className="text-[var(--color-success)]" aria-hidden="true" />
        <h3 className="font-display font-bold text-xl text-[var(--color-text)]">
          {quoteContent.success.heading}
        </h3>
        <p className="text-[var(--color-text-muted)] text-sm max-w-[40ch]">
          {quoteContent.success.body}
        </p>
      </div>
    );
  }

  return (
    <form
      aria-label={quoteContent.aria_label}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "bg-[var(--color-surface)] rounded-[var(--radius-card)] shadow-[var(--shadow-md)] p-[var(--space-8)]",
        className
      )}
    >
      <h2 className="font-display font-bold text-2xl text-[var(--color-text)] mb-[var(--space-2)]">
        {quoteContent.heading}
      </h2>
      <p className="text-[var(--color-text-muted)] text-sm mb-[var(--space-6)]">
        {quoteContent.subhead}
      </p>

      {status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-[var(--space-3)] p-[var(--space-4)] mb-[var(--space-4)] rounded-[var(--radius-md)] bg-red-50 text-red-700 text-sm"
        >
          <AlertCircle size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>{quoteContent.error.network}</span>
        </div>
      )}

      <div className="flex flex-col gap-[var(--space-4)]">
        {/* Name */}
        <div>
          <label htmlFor="quote-name" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.name} <span aria-hidden="true" className="text-[var(--color-destructive)]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="given-name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            {...register("name")}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "placeholder:text-[var(--color-text-muted)] outline-none transition-shadow duration-150",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)]",
              errors.name ? "border-[var(--color-destructive)]" : "border-[var(--color-border)]"
            )}
            placeholder="Jane"
          />
          {errors.name && (
            <p id="quote-name-error" role="alert" className="mt-[var(--space-1)] text-xs text-[var(--color-destructive)]">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.phone} <span aria-hidden="true" className="text-[var(--color-destructive)]">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            {...register("phone")}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "placeholder:text-[var(--color-text-muted)] outline-none transition-shadow duration-150",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)]",
              errors.phone ? "border-[var(--color-destructive)]" : "border-[var(--color-border)]"
            )}
            placeholder="(512) 555-0100"
          />
          {errors.phone && (
            <p id="quote-phone-error" role="alert" className="mt-[var(--space-1)] text-xs text-[var(--color-destructive)]">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.email}
          </label>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "placeholder:text-[var(--color-text-muted)] outline-none transition-shadow duration-150",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)] border-[var(--color-border)]"
            )}
            placeholder="jane@email.com"
          />
        </div>

        {/* Service */}
        <div>
          <label htmlFor="quote-service" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.service} <span aria-hidden="true" className="text-[var(--color-destructive)]">*</span>
          </label>
          <select
            id="quote-service"
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "quote-service-error" : undefined}
            {...register("service")}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "outline-none transition-shadow duration-150",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)]",
              errors.service ? "border-[var(--color-destructive)]" : "border-[var(--color-border)]"
            )}
          >
            <option value="">Select service type…</option>
            {quoteContent.service_options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="quote-service-error" role="alert" className="mt-[var(--space-1)] text-xs text-[var(--color-destructive)]">
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Postcode */}
        <div>
          <label htmlFor="quote-postcode" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.postcode} <span aria-hidden="true" className="text-[var(--color-destructive)]">*</span>
          </label>
          <input
            id="quote-postcode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            aria-required="true"
            aria-invalid={!!errors.postcode}
            aria-describedby={errors.postcode ? "quote-postcode-error" : undefined}
            {...register("postcode")}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "placeholder:text-[var(--color-text-muted)] outline-none transition-shadow duration-150",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)]",
              errors.postcode ? "border-[var(--color-destructive)]" : "border-[var(--color-border)]"
            )}
            placeholder="78701"
          />
          {errors.postcode && (
            <p id="quote-postcode-error" role="alert" className="mt-[var(--space-1)] text-xs text-[var(--color-destructive)]">
              {errors.postcode.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="quote-description" className="block text-sm font-medium text-[var(--color-text)] mb-[var(--space-1)]">
            {quoteContent.field.description}
          </label>
          <textarea
            id="quote-description"
            rows={3}
            {...register("description")}
            placeholder={quoteContent.field.description_placeholder}
            className={cn(
              "w-full px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] border text-sm bg-[var(--color-input)] text-[var(--color-text)]",
              "placeholder:text-[var(--color-text-muted)] outline-none transition-shadow duration-150 resize-y min-h-[80px]",
              "focus:shadow-[var(--shadow-focus)] focus:border-[var(--color-focus-ring)] border-[var(--color-border)]"
            )}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
          className={cn(
            "w-full py-[var(--space-4)] px-[var(--space-6)] rounded-[var(--radius-md)] font-semibold text-sm",
            "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]",
            "transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[var(--shadow-accent)]",
            "active:translate-y-0 active:scale-[0.97]",
            "focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2",
            "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
          )}
        >
          {status === "submitting" ? "Sending…" : quoteContent.submit}
        </button>
      </div>
    </form>
  );
}
