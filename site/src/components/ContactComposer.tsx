"use client";

import { useState } from "react";
import { mailtoLink, whatsappLink } from "@/content/site";
import { Mail, WhatsApp } from "./icons";

const TYPES = ["Mobile app", "Web system", "Payments", "Fix an existing app", "Something else"] as const;

/**
 * No server needed: the message is composed here, then handed to the
 * visitor's email app or WhatsApp, so it always reaches Maxwell directly.
 */
export default function ContactComposer() {
  const [name, setName] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("Mobile app");
  const [message, setMessage] = useState("");

  const text = `Hi Maxwell, I'm ${name || "[your name]"}.\n\nProject: ${type}\n\n${message || "[a few lines about it]"}`;
  const ready = name.trim().length > 1 && message.trim().length > 9;

  const field =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-3 focus:border-accent-ink";

  return (
    <form className="card space-y-4 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm text-ink-2">
          Your name
        </label>
        <input id="c-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ama Mensah" />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm text-ink-2">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <label
              key={t}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                type === t ? "border-transparent bg-accent text-on-accent" : "border-line text-ink-2 hover:border-line-strong"
              }`}
            >
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm text-ink-2">
          A few lines about it
        </label>
        <textarea
          id="c-msg"
          rows={4}
          className={`${field} resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What it should do, who will use it, and when you'd like it."
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={ready ? mailtoLink(`${type}: enquiry from ${name}`, text) : undefined}
          aria-disabled={!ready}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
            ready ? "bg-ink text-bg hover:opacity-90" : "pointer-events-none bg-sunk text-ink-3"
          }`}
        >
          <Mail /> Send by email
        </a>
        <a
          href={ready ? whatsappLink(text) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!ready}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
            ready ? "bg-[#25D366] text-black hover:opacity-90" : "pointer-events-none bg-sunk text-ink-3"
          }`}
        >
          <WhatsApp /> Send on WhatsApp
        </a>
      </div>
      <p className="text-xs text-ink-3" aria-live="polite">
        {ready ? "Opens your email app or WhatsApp with the message filled in." : "Add your name and a short message to send."}
      </p>
    </form>
  );
}
