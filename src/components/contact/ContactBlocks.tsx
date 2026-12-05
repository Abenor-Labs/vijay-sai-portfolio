"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/data";
import { Magnetic } from "@/components/motion/Magnetic";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = PROFILE.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <>
      <Magnetic>
        <button className="btn" onClick={copy}>Copy email <span className="btn__arrow">⧉</span></button>
      </Magnetic>
      <span className={`copy-toast ${copied ? "is-on" : ""}`} role="status">{copied ? "Copied to clipboard ✓" : ""}</span>
    </>
  );
}

/** Opens the visitor's mail client with a pre-filled message. */
export function ContactForm() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <input id="f-name" name="name" type="text" placeholder=" " required autoComplete="name" />
        <label htmlFor="f-name">Your name</label>
      </div>
      <div className="field">
        <input id="f-email" name="email" type="email" placeholder=" " required autoComplete="email" />
        <label htmlFor="f-email">Email address</label>
      </div>
      <div className="field">
        <textarea id="f-msg" name="message" placeholder=" " required />
        <label htmlFor="f-msg">What are you building?</label>
      </div>
      <Magnetic className="justify-self-start">
        <button className="btn btn--solid" type="submit">Send message <span className="btn__arrow">→</span></button>
      </Magnetic>
    </form>
  );
}
