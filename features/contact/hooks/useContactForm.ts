"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { FormEvent } from "react";

export type ContactFormStatus = "idle" | "sending" | "success" | "error";

export function useContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleStatusReset = useCallback(() => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setStatus("idle");
      setErrorMessage("");
    }, 5000);
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);

      setStatus("sending");
      setErrorMessage("");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.get("name"),
            email: data.get("email"),
            tel: data.get("tel"),
            message: data.get("mes"),
          }),
        });

        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(json.error || "Failed to send message.");
        }

        setStatus("success");
        form.reset();
      } catch (err) {
        setStatus("error");
        if (err instanceof Error && err.message) {
          setErrorMessage(err.message);
        } else {
          setErrorMessage("Failed to send message. Please try again.");
        }
      }

      scheduleStatusReset();
    },
    [scheduleStatusReset]
  );

  return {
    status,
    errorMessage,
    isSending: status === "sending",
    handleSubmit,
  };
}
