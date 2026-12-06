"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { personal } from "@/data/personal";

type InquiryType = "SWE Internship" | "Research Collaboration" | "Systems / General";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("SWE Internship");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<{ name: boolean; email: boolean; message: boolean }>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (trimmed.length < 2) return "Enter your name (at least 2 characters).";
    }
    if (field === "email") {
      if (!trimmed) return "Enter a reply email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter a valid email address (for example, name@domain.com).";
      }
    }
    if (field === "message") {
      if (trimmed.length < 10) return "Include a brief note (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleInputChange = (field: keyof FormErrors, value: string) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "message") setMessage(value);

    // Clear existing error as soon as the user fixes the value
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage("");

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setSubmitting(true);
    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: name.trim(),
            reply_to: email.trim(),
            inquiry_type: inquiryType,
            message: message.trim(),
          },
          { publicKey }
        );
        setStatusMessage("Dispatch transmitted. Thank you for reaching out.");
        setName("");
        setEmail("");
        setMessage("");
        setTouched({ name: false, email: false, message: false });
        setErrors({});
      } else {
        const subject = encodeURIComponent(`[${inquiryType}] Note from ${name.trim()}`);
        const body = encodeURIComponent(
          `From: ${name.trim()} (${email.trim()})\nTopic: ${inquiryType}\n\n${message.trim()}`
        );
        window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
        setStatusMessage(
          `Opened your mail client addressed to ${personal.email}. You can also copy the email address directly.`
        );
      }
    } catch {
      setStatusMessage(
        `Transmission failed. Please email ${personal.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      {/* Section Header Bar */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-alt)] px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
        <div className="flex items-center gap-2 text-[var(--ink)]">
          <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
          <span>[ 05 // COMMS_CHANNEL ]</span>
        </div>
        <div className="text-[var(--ink-muted)]">
          DIRECT RESPONSE // TYPICALLY WITHIN 24H
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-3xl sm:text-5xl text-[var(--ink)] uppercase">
            DIRECT DISPATCH &amp; INQUIRIES
          </h2>
          <p className="text-base text-[var(--ink-muted)] max-w-[60ch]">
            Open to software engineering internships, systems research collaborations, and algorithmic tooling work.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 border border-[var(--ink)] bg-[var(--ink)] gap-[1px]">
          {/* Left 5 Cols: Direct Contact Channels */}
          <div className="lg:col-span-5 bg-[var(--paper)] flex flex-col justify-between divide-y divide-[var(--ink)]">
            <div className="p-6 space-y-4">
              <div className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--accent)] font-semibold">
                [ PRIMARY ENDPOINT ]
              </div>
              <div className="font-mono-tech text-sm sm:text-base font-bold text-[var(--ink)] break-all">
                {personal.email}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2.5 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors cursor-pointer min-h-[44px]"
                >
                  {copiedEmail ? "COPIED TO CLIPBOARD ✓" : "COPY EMAIL ADDRESS"}
                </button>
                <a
                  href={`mailto:${personal.email}`}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-4 py-2.5 border border-[var(--ink)] bg-[var(--paper-alt)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)] transition-colors inline-flex items-center min-h-[44px]"
                >
                  MAILTO ↗
                </a>
              </div>
              <div role="status" aria-live="polite" className="visually-hidden">
                {copiedEmail ? `Copied ${personal.email} to clipboard.` : ""}
              </div>
            </div>

            <dl className="divide-y divide-[var(--ink)]">
              <div className="p-5 flex items-center justify-between gap-4">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  GITHUB
                </dt>
                <dd>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech text-xs uppercase tracking-[0.06em] font-semibold text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-4"
                  >
                    @shambhavidas76-art ↗
                  </a>
                </dd>
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  LINKEDIN
                </dt>
                <dd>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech text-xs uppercase tracking-[0.06em] font-semibold text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-4"
                  >
                    Shambhavi Das ↗
                  </a>
                </dd>
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  LOCATION
                </dt>
                <dd className="font-mono-tech text-xs uppercase tracking-[0.06em] text-[var(--ink)]">
                  {personal.location} {"//"} {personal.college}
                </dd>
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                  PHONE
                </dt>
                <dd className="font-mono-tech text-xs tabular-nums text-[var(--ink)]">
                  +91 {personal.phone}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 7 Cols: Accessible Dispatch Form */}
          <div className="lg:col-span-7 bg-[var(--paper)] p-6 sm:p-8 lg:p-10">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="space-y-6"
            >
              <div className="border-b border-[var(--ink)] pb-3 flex items-center justify-between gap-2">
                <h3
                  id="contact-form-heading"
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink)] font-semibold"
                >
                  [ TRANSMIT_MESSAGE ]
                </h3>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  * REQUIRED FIELDS
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink)]"
                  >
                    Full Name <span className="text-[var(--accent)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    onBlur={(e) => handleBlur("name", e.target.value)}
                    aria-invalid={touched.name && Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="w-full border border-[var(--ink)] bg-[var(--paper)] px-3.5 py-3 text-base text-[var(--ink)] min-h-[48px] focus:bg-[var(--paper-alt)]"
                  />
                  {touched.name && errors.name && (
                    <p id="contact-name-error" className="font-mono-tech text-xs text-[var(--accent)]">
                      [ERR] {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink)]"
                  >
                    Reply Email <span className="text-[var(--accent)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    aria-invalid={touched.email && Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full border border-[var(--ink)] bg-[var(--paper)] px-3.5 py-3 text-base text-[var(--ink)] min-h-[48px] focus:bg-[var(--paper-alt)]"
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-error" className="font-mono-tech text-xs text-[var(--accent)]">
                      [ERR] {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* 3 Exclusive Options via Native Radio Fieldset (Modern Web Guidance) */}
              <fieldset className="border border-[var(--ink)] p-4 bg-[var(--paper-alt)]">
                <legend className="font-mono-tech text-xs uppercase tracking-[0.08em] px-2 text-[var(--ink)] font-semibold">
                  Inquiry Category
                </legend>
                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  {(["SWE Internship", "Research Collaboration", "Systems / General"] as const).map(
                    (option) => {
                      const optionId = `inquiry-${option.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                      return (
                        <div key={option} className="flex items-center gap-2.5">
                          <input
                            id={optionId}
                            type="radio"
                            name="inquiryType"
                            value={option}
                            checked={inquiryType === option}
                            onChange={() => setInquiryType(option)}
                            className="w-4 h-4 accent-[#D01717] cursor-pointer shrink-0"
                          />
                          <label
                            htmlFor={optionId}
                            className="font-mono-tech text-xs uppercase tracking-[0.04em] text-[var(--ink)] cursor-pointer py-1"
                          >
                            {option}
                          </label>
                        </div>
                      );
                    }
                  )}
                </div>
              </fieldset>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[var(--ink)]"
                >
                  Message <span className="text-[var(--accent)]" aria-hidden="true">*</span>
                </label>
                <span id="contact-message-hint" className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  Minimum 10 characters. Share role details, project context, or links.
                </span>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  onBlur={(e) => handleBlur("message", e.target.value)}
                  aria-invalid={touched.message && Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-hint contact-message-error" : "contact-message-hint"
                  }
                  className="w-full border border-[var(--ink)] bg-[var(--paper)] px-3.5 py-3 text-base text-[var(--ink)] focus:bg-[var(--paper-alt)]"
                />
                {touched.message && errors.message && (
                  <p id="contact-message-error" className="font-mono-tech text-xs text-[var(--accent)]">
                    [ERR] {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="font-mono-tech text-xs uppercase tracking-[0.08em] px-6 py-3.5 bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--ink)] transition-colors cursor-pointer min-h-[48px] disabled:opacity-60"
                >
                  {submitting ? "TRANSMITTING..." : "SEND DISPATCH →"}
                </button>

                <div role="status" aria-live="polite" className="text-xs font-mono-tech text-[var(--ink)]">
                  {statusMessage}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
