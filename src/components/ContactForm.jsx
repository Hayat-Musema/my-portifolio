"use client";

import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

const initialForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle", message: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({ type: "error", message: result.error || "Your message could not be sent. Please try again." });
        return;
      }

      setForm(initialForm);
      setStatus({ type: "success", message: "Thanks for reaching out. Your message has been received." });
    } catch {
      setStatus({ type: "error", message: "Could not reach the server. Please try again in a moment." });
    }
  }

  const isLoading = status.type === "loading";

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="form-heading">Send a message</p>
      <label htmlFor="contact-name">Name</label>
      <input
        id="contact-name"
        name="name"
        value={form.name}
        onChange={updateField}
        minLength={2}
        maxLength={100}
        autoComplete="name"
        required
      />
      <label htmlFor="contact-email">Email</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        value={form.email}
        onChange={updateField}
        maxLength={254}
        autoComplete="email"
        required
      />
      <label htmlFor="contact-message">Message</label>
      <textarea
        id="contact-message"
        name="message"
        value={form.message}
        onChange={updateField}
        minLength={10}
        maxLength={2000}
        rows={3}
        required
      />
      <button className="button button-primary form-submit" type="submit" disabled={isLoading}>
        {isLoading ? <LoaderCircle className="spinner" size={14} aria-hidden="true" /> : null}
        {isLoading ? "Sending…" : "Send message"}
        {!isLoading ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
      </button>
      <p
        className={`form-status form-status-${status.type}`}
        role={status.type === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
