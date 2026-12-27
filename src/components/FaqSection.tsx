"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { IDENTITY_FAQS } from "@/lib/identity";
import GlowButton from "@/components/GlowButton";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  function toggleItem(index: number) {
    if (showAll) {
      setShowAll(false);
      setOpenIndex(index);
      return;
    }
    setOpenIndex((current) => (current === index ? -1 : index));
  }

  return (
    <section id="faq" className="faq-board">
      <div className="page-shell faq-board-grid">
        <div className="faq-board-intro">
          <p className="faq-board-kicker">Support &amp; FAQ</p>
          <h2 className="faq-board-title">
            Frequently Asked
            <br />
            Questions
          </h2>
          <p className="faq-board-lead">
            Quick answers about Md Shahed, coverage, services, and contact.
          </p>

          <div className="faq-help-card">
            <p className="faq-help-title">Need help?</p>
            <p className="faq-help-copy">Talk directly with Md Shahed.</p>
            <div className="faq-help-actions">
              <GlowButton href="/contact" size="sm">
                Contact Support
              </GlowButton>
              <button
                type="button"
                className="faq-view-all"
                onClick={() => {
                  setShowAll(true);
                  setOpenIndex(0);
                }}
              >
                View all questions
              </button>
            </div>
          </div>
        </div>

        <div className="faq-board-list">
          {IDENTITY_FAQS.map((item, index) => {
            const open = showAll || openIndex === index;
            return (
              <div key={item.question} className={`faq-board-item${open ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-board-question"
                  aria-expanded={open}
                  onClick={() => toggleItem(index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-board-icon" aria-hidden="true">
                    {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div className="faq-board-answer" hidden={!open}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
