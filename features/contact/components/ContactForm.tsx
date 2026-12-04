"use client";

import SendIcon from "@mui/icons-material/Send";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { useContactForm } from "../hooks/useContactForm";
import ContactField from "./ContactField";

function ContactForm() {
  const { status, errorMessage, isSending, handleSubmit } = useContactForm();

  let submitButtonText = "Send Message";
  if (isSending) {
    submitButtonText = "Sending…";
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-5 lg:col-span-7"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ContactField
          id="contact-name"
          name="name"
          label="Name"
          placeholder="Your full name"
          required
        />

        <ContactField
          id="contact-email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          required
        />
      </div>

      <ContactField
        id="contact-tel"
        name="tel"
        type="tel"
        label="Phone"
        optionalNote="Optional"
        placeholder="+977 98XXXXXXXX"
      />

      <ContactField
        id="contact-message"
        name="mes"
        label="Message"
        placeholder="Tell me about your project, timeline, or question..."
        multiline
        rows={5}
        required
      />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
        >
          <span>{submitButtonText}</span>
          <SendIcon aria-hidden="true" sx={{ fontSize: 16 }} />
        </button>

        {status === "success" && (
          <p
            role="status"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400"
          >
            <CheckCircleOutlineIcon aria-hidden="true" sx={{ fontSize: 18 }} />
            <span>Message sent successfully!</span>
          </p>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 dark:text-red-400"
          >
            <ErrorOutlineIcon aria-hidden="true" sx={{ fontSize: 18 }} />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
