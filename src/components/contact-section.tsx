"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Mail, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSchema,
  inquiryTypes,
  materialTypes,
  type ContactFormValues
} from "@/lib/contact-schema";
import { countryCodes } from "@/lib/country-codes";
import { siteConfig } from "@/lib/site";

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [widgetId, setWidgetId] = useState<string>();
  const turnstileRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: "I Want to Sell Scrap",
      materialType: "Ferrous Scrap",
      countryCode: "+971"
    }
  });

  useEffect(() => {
    if (!siteKey || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current || widgetId) return;
      const renderedWidgetId = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        callback: (token) => setValue("turnstileToken", token),
        "expired-callback": () => setValue("turnstileToken", "")
      });
      setWidgetId(renderedWidgetId);
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
  }, [setValue, siteKey, widgetId]);

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    setServerMessage("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        phone: `${values.countryCode} ${values.phone}`.trim()
      })
    });

    const data = (await response.json()) as { message?: string };

    if (!response.ok) {
      setStatus("error");
      setServerMessage(data.message || "Something went wrong. Please try again.");
      window.turnstile?.reset(widgetId);
      setValue("turnstileToken", "");
      return;
    }

    setStatus("success");
    setServerMessage("Thank you. Our team will contact you shortly.");
    reset();
    window.turnstile?.reset(widgetId);
  }

  return (
    <Section
      id="contact"
      className="bg-white dark:bg-navy"
      eyebrow="Contact"
      title="Send an inquiry to Al Umar Trading."
      intro="Tell us whether you want to sell scrap, buy material, or discuss a partnership. Our team will review the details and respond shortly."
    >
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="rounded-md border border-white/10 bg-navy p-7 text-white shadow-premium">
          <h3 className="font-heading text-2xl font-bold">Start a trade conversation</h3>
          <p className="mt-4 leading-8 text-white/72">
            Share material type, quantity, country, and your preferred contact
            details. For urgent inquiries, WhatsApp is always visible on the page.
          </p>
          <div className="mt-8 space-y-5">
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-electric" />
              {siteConfig.email}
            </a>
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-electric" />
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-md border border-navy/10 bg-section p-5 shadow-card dark:border-white/10 dark:bg-white/5 sm:p-7"
          noValidate
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Inquiry Type" error={errors.inquiryType?.message}>
              <Select {...register("inquiryType")} aria-label="Inquiry type">
                {inquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Company Name" error={errors.companyName?.message}>
              <Input {...register("companyName")} placeholder="Your company" />
            </Field>
            <Field label="Person Name" error={errors.personName?.message}>
              <Input {...register("personName")} placeholder="Contact person" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input {...register("email")} type="email" placeholder="name@company.com" />
            </Field>
            <Field
              label="Phone"
              error={errors.countryCode?.message || errors.phone?.message}
            >
              <div className="flex gap-2">
                <Select
                  {...register("countryCode")}
                  aria-label="Country code"
                  className="w-[7.5rem] shrink-0 px-2"
                >
                  {countryCodes.map((c) => (
                    <option key={`${c.iso2}-${c.dial}`} value={c.dial}>
                      {c.flag} {c.dial}
                    </option>
                  ))}
                </Select>
                <Input
                  {...register("phone")}
                  type="tel"
                  inputMode="numeric"
                  placeholder="50 123 4567"
                  className="flex-1"
                />
              </div>
            </Field>
            <Field label="Country" error={errors.country?.message}>
              <Input {...register("country")} placeholder="Country" />
            </Field>
            <Field label="Material Type" error={errors.materialType?.message}>
              <Select {...register("materialType")} aria-label="Material type">
                {materialTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </Field>
            <Field
              label="Estimated Quantity"
              error={errors.estimatedQuantity?.message}
            >
              <Input {...register("estimatedQuantity")} placeholder="Example: 100 MT" />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Message" error={errors.message?.message}>
              <Textarea
                {...register("message")}
                placeholder="Share material details, location, timeline, and any documentation requirements."
              />
            </Field>
          </div>

          {siteKey ? <div ref={turnstileRef} className="mt-5" /> : null}
          <input type="hidden" {...register("turnstileToken")} />

          {serverMessage ? (
            <div
              className={
                status === "success"
                  ? "mt-5 rounded-md border border-recycled/20 bg-recycled/10 px-4 py-3 text-sm font-semibold text-recycled"
                  : "mt-5 rounded-md border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-600"
              }
              role="status"
            >
              {serverMessage}
            </div>
          ) : null}

          <Button
            type="submit"
            className="mt-6 w-full sm:w-auto"
            variant="gradient"
            disabled={isSubmitting}
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Submit Inquiry
          </Button>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-charcoal dark:text-white">
        {label}
      </span>
      {children}
      {error ? <span className="mt-2 block text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
