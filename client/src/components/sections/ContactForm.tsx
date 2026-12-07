"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Read the WhatsApp number from client/.env.local.
// Format: country code + number, digits only.
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

const SERVICES = [
  "Software Solutions",
  "Hardware & IT",
  "Artificial Intelligence",
  "Cloud Solutions",
  "Mobile Applications",
  "Digital Marketing",
] as const;

interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

interface ApiError {
  field: string;
  message: string;
}

const INITIAL_FORM: EnquiryFormData = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(INITIAL_FORM);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [generalError, setGeneralError] = useState("");

  // Custom service dropdown state
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const serviceDropdownRef = useRef<HTMLDivElement>(null);

  const whatsappMessage = encodeURIComponent(
    "Hello Sagacious Digital! I would like to know more about your services.",
  );

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`
    : "";

  // Close the service dropdown when clicking outside it.
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        serviceDropdownRef.current &&
        !serviceDropdownRef.current.contains(event.target as Node)
      ) {
        setIsServiceOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setGeneralError("");
    setSuccessMessage("");
  }

  function handleServiceSelect(service: string) {
    setFormData((previous) => ({
      ...previous,
      service,
    }));

    setErrors((previous) => ({
      ...previous,
      service: "",
    }));

    setGeneralError("");
    setSuccessMessage("");
    setIsServiceOpen(false);
  }

  function handleServiceKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!isServiceOpen) {
          const selectedIndex = SERVICES.indexOf(
            formData.service as (typeof SERVICES)[number],
          );

          setActiveServiceIndex(selectedIndex >= 0 ? selectedIndex : 0);
          setIsServiceOpen(true);
        } else {
          setActiveServiceIndex((previous) =>
            previous === SERVICES.length - 1 ? 0 : previous + 1,
          );
        }
        break;

      case "ArrowUp":
        event.preventDefault();

        if (!isServiceOpen) {
          const selectedIndex = SERVICES.indexOf(
            formData.service as (typeof SERVICES)[number],
          );

          setActiveServiceIndex(
            selectedIndex >= 0 ? selectedIndex : SERVICES.length - 1,
          );
          setIsServiceOpen(true);
        } else {
          setActiveServiceIndex((previous) =>
            previous === 0 ? SERVICES.length - 1 : previous - 1,
          );
        }
        break;

      case "Enter":
      case " ":
        event.preventDefault();

        if (isServiceOpen) {
          handleServiceSelect(SERVICES[activeServiceIndex]);
        } else {
          const selectedIndex = SERVICES.indexOf(
            formData.service as (typeof SERVICES)[number],
          );

          setActiveServiceIndex(selectedIndex >= 0 ? selectedIndex : 0);
          setIsServiceOpen(true);
        }
        break;

      case "Escape":
        event.preventDefault();
        setIsServiceOpen(false);
        break;

      case "Home":
        if (isServiceOpen) {
          event.preventDefault();
          setActiveServiceIndex(0);
        }
        break;

      case "End":
        if (isServiceOpen) {
          event.preventDefault();
          setActiveServiceIndex(SERVICES.length - 1);
        }
        break;

      case "Tab":
        setIsServiceOpen(false);
        break;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrors({});
    setGeneralError("");
    setSuccessMessage("");

    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          company: formData.company || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (Array.isArray(result.errors)) {
          const fieldErrors: Record<string, string> = {};

          (result.errors as ApiError[]).forEach((error) => {
            fieldErrors[error.field] = error.message;
          });

          setErrors(fieldErrors);
        } else {
          setGeneralError(
            result.message || "Something went wrong. Please try again.",
          );
        }

        return;
      }

      setSuccessMessage(
        "Your enquiry has been submitted successfully! We'll be in touch.",
      );

      setFormData(INITIAL_FORM);
    } catch {
      setGeneralError(
        "Unable to connect to our server. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClasses =
    "w-full rounded-xl border border-[#DCE8E8] bg-[#FAFCFC] px-4 py-3.5 text-sm text-brand-dark outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-brand-primary/40 focus:border-brand-primary focus:bg-white focus:ring-4 focus:ring-brand-primary/10";

  const labelClasses = "mb-2 block text-sm font-semibold text-brand-dark";

  function getFieldError(field: string) {
    return errors[field] ? (
      <p className="mt-1.5 text-xs font-medium text-red-600">{errors[field]}</p>
    ) : null;
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative overflow-hidden rounded-3xl border border-[#DCECEC] bg-white p-6 shadow-[0_15px_55px_rgba(30,90,95,0.07)] sm:p-9 lg:p-11">
        {/* Decorative accent */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-brand-accent to-transparent"
        />

        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
            Your next step starts here
          </span>

          <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-brand-dark sm:text-3xl">
            Send us an enquiry
          </h2>

          <p className="mt-3 text-sm leading-7 text-brand-muted">
            Share a few details about what you have in mind. We&apos;ll get back
            to you to explore how we can help.
          </p>
        </div>

        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800"
          >
            <span className="font-semibold">Enquiry received!</span>
            <br />
            {successMessage}
          </div>
        )}

        {generalError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className={labelClasses}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                maxLength={150}
                required
                aria-invalid={Boolean(errors.fullName)}
                className={inputClasses}
              />

              {getFieldError("fullName")}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className={labelClasses}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={30}
                required
                aria-invalid={Boolean(errors.phone)}
                className={inputClasses}
              />

              {getFieldError("phone")}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClasses}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                maxLength={191}
                required
                aria-invalid={Boolean(errors.email)}
                className={inputClasses}
              />

              {getFieldError("email")}
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className={labelClasses}>
                Company Name{" "}
                <span className="font-normal text-brand-muted">(Optional)</span>
              </label>

              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Enter your company name"
                value={formData.company}
                onChange={handleChange}
                maxLength={191}
                aria-invalid={Boolean(errors.company)}
                className={inputClasses}
              />

              {getFieldError("company")}
            </div>

            {/* Service */}
            <div className="sm:col-span-2">
              <label
                id="service-label"
                htmlFor="service-dropdown"
                className={labelClasses}
              >
                Service Interested In <span className="text-red-500">*</span>
              </label>

              <div ref={serviceDropdownRef} className="relative">
                {/* Dropdown Trigger */}
                <button
                  id="service-dropdown"
                  type="button"
                  role="combobox"
                  aria-labelledby="service-label"
                  aria-expanded={isServiceOpen}
                  aria-haspopup="listbox"
                  aria-controls="service-options"
                  aria-activedescendant={
                    isServiceOpen
                      ? `service-option-${activeServiceIndex}`
                      : undefined
                  }
                  aria-invalid={Boolean(errors.service)}
                  onClick={() => {
                    const selectedIndex = SERVICES.indexOf(
                      formData.service as (typeof SERVICES)[number],
                    );

                    setActiveServiceIndex(
                      selectedIndex >= 0 ? selectedIndex : 0,
                    );

                    setIsServiceOpen((previous) => !previous);
                  }}
                  onKeyDown={handleServiceKeyDown}
                  className={`flex w-full items-center justify-between rounded-xl border bg-[#FAFCFC] px-4 py-3.5 text-left text-sm outline-none transition-all duration-200 hover:border-brand-primary/40 focus:border-brand-primary focus:bg-white focus:ring-4 focus:ring-brand-primary/10 ${
                    errors.service
                      ? "border-red-400"
                      : isServiceOpen
                        ? "border-brand-primary bg-white ring-4 ring-brand-primary/10"
                        : "border-[#DCE8E8]"
                  }`}
                >
                  <span
                    className={
                      formData.service ? "text-brand-dark" : "text-slate-400"
                    }
                  >
                    {formData.service || "Select a service"}
                  </span>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-5 w-5 shrink-0 text-brand-primary transition-transform duration-200 ${
                      isServiceOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* Custom Dropdown Options */}
                {isServiceOpen && (
                  <div
                    id="service-options"
                    role="listbox"
                    aria-labelledby="service-label"
                    className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-xl border border-brand-primary/15 bg-white p-1.5 shadow-[0_15px_40px_rgba(8,127,140,0.14)]"
                  >
                    {SERVICES.map((service, index) => {
                      const isSelected = formData.service === service;
                      const isActive = activeServiceIndex === index;

                      return (
                        <button
                          key={service}
                          id={`service-option-${index}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setActiveServiceIndex(index)}
                          onClick={() => handleServiceSelect(service)}
                          className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm transition-all duration-150 ${
                            isSelected
                              ? "bg-brand-primary/10 font-semibold text-brand-primary"
                              : isActive
                                ? "bg-[#EAF6F7] text-brand-primary"
                                : "text-brand-dark hover:bg-[#F0F8F8] hover:text-brand-primary"
                          }`}
                        >
                          <span>{service}</span>

                          {isSelected && (
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4 shrink-0"
                            >
                              <path d="m5 12 4 4L19 6" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {getFieldError("service")}
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelClasses}>
                Tell Us About Your Requirements{" "}
                <span className="text-red-500">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Describe your idea, project or requirements..."
                value={formData.message}
                onChange={handleChange}
                maxLength={5000}
                required
                aria-invalid={Boolean(errors.message)}
                className={`${inputClasses} min-h-36 resize-y`}
              />

              <div className="mt-1.5 flex justify-between gap-3">
                {getFieldError("message")}

                <span className="ml-auto text-xs text-brand-muted">
                  {formData.message.length}/5000
                </span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8 flex flex-col gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(13,146,158,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_12px_28px_rgba(13,146,158,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Submitting..." : "Send Enquiry"}

              {!isSubmitting && (
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              )}
            </button>

            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-[#E5EEEE]" />

              <span className="text-xs font-medium uppercase tracking-wider text-brand-muted">
                Or connect directly
              </span>

              <span className="h-px flex-1 bg-[#E5EEEE]" />
            </div>

            {/* WhatsApp Contact */}
            {WHATSAPP_NUMBER ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE8E8] bg-white px-7 py-4 text-sm font-semibold text-brand-dark transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#F2FBF5] hover:text-[#168A45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:w-auto"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current text-[#25D366]"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.25-1.64a11.93 11.93 0 0 0 5.82 1.49h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.5-8.43ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.43-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.68-1.64-.93-2.25-.24-.59-.49-.51-.68-.52h-.58c-.2 0-.52.08-.8.37-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                </svg>
                Send us a message on WhatsApp
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-[#DCE8E8] bg-[#FAFCFC] px-5 py-4 text-center text-sm text-brand-muted">
                WhatsApp contact is currently unavailable.
              </div>
            )}
          </div>

          <p className="mt-6 text-center text-xs leading-6 text-brand-muted">
            Your information will only be used to respond to your enquiry.
          </p>
        </form>
      </div>
    </div>
  );
}
