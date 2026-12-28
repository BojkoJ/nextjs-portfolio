"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { COPY } from "@/lib/data";

export default function NotFound() {
  const { language } = useLanguage();
  const copy = COPY[language];

  return (
    <main id="main" tabIndex={-1} className="section">
      <div className="shell">
        <h1 className="section-head__title">{copy.notFoundTitle}</h1>
        <p className="contact-lede-sub">{copy.notFoundText}</p>
        <Link href="/" className="btn btn--primary">
          {copy.notFoundBack}
        </Link>
      </div>
    </main>
  );
}
