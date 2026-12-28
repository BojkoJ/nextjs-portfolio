"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CONTROLLER, PRIVACY_PATH } from "@/lib/legal";
import { useLanguage } from "@/context/language-context";
import { COPY } from "@/lib/data";
import { SectionHead } from "./ui/SectionHead";
import { Icon } from "./ui/Icon";
import { reveal } from "@/lib/motion";
import { sendEmail, type SendEmailResult } from "@/actions/sendEmail";

export default function Contact() {
  const { language } = useLanguage();
  const copy = COPY[language];

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    // The call itself rejects when the visitor is offline or a new version was
    // deployed meanwhile. The typed message has to survive that.
    const result: SendEmailResult = await sendEmail(new FormData(form)).catch(
      () => ({ ok: false, reason: "failed" })
    );

    if (!result.ok) {
      setStatus("error");
      return;
    }
    form.reset();
    setStatus("sent");
  };

  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHead title={copy.contactTitle} id="contact" />

        <motion.h3 className="contact-lede" {...reveal()}>
          {copy.contactLede}{" "}
          <span className="accent">{copy.contactLedeAccent}</span>
        </motion.h3>
        <motion.p className="contact-lede-sub" {...reveal(0.06)}>
          {copy.contactLedeSub}
        </motion.p>
        <motion.p className="contact-direct" {...reveal(0.1)}>
          {copy.contactDirect}{" "}
          <a href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a>
        </motion.p>

        <motion.div className="contact-grid" {...reveal(0.14)}>
          <div className="contact-channels">
            <a href={`mailto:${CONTROLLER.email}`}>
              <span className="label">email</span>
              <span className="val">{CONTROLLER.email}</span>
            </a>
            <a
              href="https://github.com/BojkoJ"
              target="_blank"
              rel="noreferrer"
            >
              <span className="label">github</span>
              <span className="val">github.com/BojkoJ</span>
            </a>
            <a
              href="https://linkedin.com/in/jan-bojko/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="label">linkedin</span>
              <span className="val">jan-bojko</span>
            </a>
            <a href="/CV.pdf" download>
              <span className="label">{copy.cvLabel}</span>
              <span className="val">{copy.cvChannel}</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            {/* Honeypot for bots, checked in the server action. */}
            <input
              className="form-trap"
              type="text"
              name="leave_blank"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="field">
              <label htmlFor="cf-email">
                {copy.contactForm.emailLabel}
                <span className="req">*</span>
              </label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={250}
                placeholder={copy.contactForm.emailPh}
              />
            </div>
            <div className="field field--grow">
              <label htmlFor="cf-msg">
                {copy.contactForm.messageLabel}
                <span className="req">*</span>
              </label>
              <textarea
                id="cf-msg"
                name="message"
                required
                maxLength={5000}
                placeholder={copy.contactForm.messagePh}
              />
            </div>
            <label className="consent" htmlFor="cf-consent">
              <input
                id="cf-consent"
                name="consent"
                type="checkbox"
                required
              />
              <span>
                {copy.contactForm.consentPre}
                <Link href={PRIVACY_PATH} target="_blank" rel="noreferrer">
                  {copy.contactForm.consentLink}
                </Link>
                <span className="req">*</span>
              </span>
            </label>
            <button
              type="submit"
              className="btn btn--primary form-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? copy.formSending : copy.contactForm.submit}
              <Icon name="send" size={14} />
            </button>
            {status === "sent" ? (
              <div className="form-sent" role="status">
                ✓ {copy.formSentMsg}
              </div>
            ) : null}
            {status === "error" ? (
              <div className="form-error" role="alert">
                {copy.formErrorMsg}
              </div>
            ) : null}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
