"use client";

import { useState, type FormEvent } from "react";
import { normalizeYouTubeUrl } from "../extract.helpers";

/**
 * Owns the link form: the input value, its validation message, the shake trigger
 * and clipboard paste. Calls `onSubmit` once with a normalised URL.
 */
export function useExtractForm(onSubmit: (url: string) => void) {
  const [value, setValue] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [shake, setShake] = useState(0);

  function change(next: string) {
    setValue(next);
    if (fieldError) setFieldError(null);
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = normalizeYouTubeUrl(value);
    if (!url) {
      setFieldError("That isn't a YouTube video or playlist link.");
      setShake((n) => n + 1);
      return;
    }
    setFieldError(null);
    onSubmit(url);
  }

  async function paste() {
    try {
      setValue((await navigator.clipboard.readText()).trim());
      setFieldError(null);
    } catch {
      setFieldError(
        "Your browser blocked clipboard access. Paste with Ctrl+V instead.",
      );
    }
  }

  function reset() {
    setValue("");
    setFieldError(null);
  }

  return { value, fieldError, shake, change, submit, paste, reset };
}
