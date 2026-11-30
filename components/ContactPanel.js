"use client";
import { useState } from "react";
import { useToast } from "./ToastContext";

export default function ContactPanel({ links }) {
  const notify = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(`${label} copied to clipboard`);
    } catch {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:andrie.yael.dizon@adamson.edu.ph?subject=${subject}&body=${body}`;
    notify("Opening your email client...");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-layout">
      <ul className="contacts">
        {links.map((c, i) => (
          <li key={c.label} className="tilt" data-tilt data-reveal style={{ "--d": `${i * 80}ms` }}>
            <div>
              <span className="clabel">{c.label}</span>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {c.value}
              </a>
              <span className="note">{c.note}</span>
            </div>
            {c.copy && (
              <button
                type="button"
                className="copy"
                onClick={() => handleCopy(c.raw || c.value, c.label)}
              >
                Copy
              </button>
            )}
          </li>
        ))}
      </ul>

      <form className="contact-form" onSubmit={handleSubmit} noValidate data-reveal style={{ "--d": "150ms" }}>
        <h3>Send a quick message</h3>
        <label>
          <span>Your name</span>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <small className="err">{errors.name}</small>}
        </label>

        <label>
          <span>Your email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <small className="err">{errors.email}</small>}
        </label>

        <label>
          <span>Message</span>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Write your message here..."
            aria-invalid={!!errors.message}
          />
          {errors.message && <small className="err">{errors.message}</small>}
        </label>

        <button type="submit" className="btn primary">Send message</button>
      </form>
    </div>
  );
}
