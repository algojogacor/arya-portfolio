"use client";

import { FormEvent, useMemo, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export function GuestbookForm() {
  const startedAt = useMemo(() => Date.now(), []);
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          website: data.get("website"),
          message: data.get("message"),
          company: data.get("company"),
          startedAt,
        }),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error || "Submission failed.");
      form.reset();
      setMessage("");
      setState("success");
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Submission failed.");
      setState("error");
    }
  }

  return (
    <form className="guestbook-form" onSubmit={submit}>
      <div className="guestbook-form-grid">
        <label>
          <span>Name</span>
          <input name="name" minLength={2} maxLength={50} autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          <span>Website <em>optional</em></span>
          <input name="website" type="url" inputMode="url" autoComplete="url" placeholder="https://" />
        </label>
      </div>
      <label className="guestbook-message-field">
        <span>Message</span>
        <textarea
          name="message"
          minLength={10}
          maxLength={500}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Leave a thoughtful note, question, or observation."
          rows={5}
        />
        <small>{message.length}/500</small>
      </label>
      <label className="guestbook-honeypot" aria-hidden="true">
        Company<input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="guestbook-form-footer">
        <p>Entries are reviewed before publication. No email address is collected.</p>
        <button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Sign guestbook"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="guestbook-form-status" aria-live="polite">
        {state === "success" ? "Thank you. Your entry is waiting for review." : null}
        {state === "error" ? error : null}
      </div>
    </form>
  );
}
