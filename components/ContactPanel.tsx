"use client";

import { Arrow } from "./Arrow";
import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_HREF } from "../lib/company";

export function ContactPanel() {
  const [status, setStatus] = useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus("Email address copied. Paste it into your email app.");
    } catch {
      setStatus(`Copy is unavailable. Select and copy ${CONTACT_EMAIL}, or use the email link.`);
    }
  }

  return (
    <div className="contact-panel">
      <a className="button" href={CONTACT_HREF}>
        Email IOA <Arrow direction="up-right" />
      </a>
      <div className="contact-address-row">
        <span>{CONTACT_EMAIL}</span>
        <button type="button" className="copy-address" onClick={copyAddress}>
          Copy email address
        </button>
      </div>
      <p className="contact-status" role="status" aria-live="polite">{status}</p>
      <p className="contact-disclosure">
        This opens your email app. Please leave out confidential information.
      </p>
    </div>
  );
}
