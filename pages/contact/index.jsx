import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";

import { fadeIn } from "../../variants";

/** Formspree form endpoint — submissions go here */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xdabbddk";

function validate(name, email, subject, message) {
  if (!name || name.trim().length < 2) {
    return "Please enter your name (at least 2 characters).";
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  if (!emailOk) return "Please enter a valid email address.";
  if (!subject || subject.trim().length < 3) {
    return "Please add a short subject (at least 3 characters).";
  }
  if (!message || message.trim().length < 10) {
    return "Please write a message (at least 10 characters).";
  }
  return null;
}

const Contact = () => {
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const isSubmitting = status === "submitting";

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");
    const subject = String(fd.get("subject") ?? "");
    const message = String(fd.get("message") ?? "");

    const err = validate(name, email, subject, message);
    if (err) {
      setFeedback(err);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const raw = await res.text();
      let data = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        data = {};
      }

      if (res.ok) {
        if (Array.isArray(data.errors) && data.errors.length > 0) {
          const first = data.errors[0]?.message;
          setStatus("error");
          setFeedback(
            typeof first === "string" && first
              ? first
              : "Something went wrong. Please try again."
          );
        } else {
          setStatus("success");
          setFeedback(
            "Thanks — your message was sent. I’ll get back to you soon."
          );
          form.reset();
        }
      } else {
        setStatus("error");
        setFeedback(
          typeof data.error === "string" && data.error
            ? data.error
            : "Could not send right now. Please try again in a moment."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Check your connection and try again.");
    }
  };

  return (
    <div className="h-full bg-primary/30 overflow-y-auto xl:overflow-hidden pb-28 xl:pb-0">
      <div className="container mx-auto py-24 sm:py-28 xl:py-32 text-center xl:text-left flex items-center justify-center min-h-full px-4 sm:px-5">
        <div className="flex flex-col w-full max-w-[640px] xl:max-w-[700px]">
          <motion.h2
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-center mb-8 sm:mb-10"
          >
            Let&apos;s <span className="text-accent">connect.</span>
          </motion.h2>

          <AnimatePresence mode="wait">
            {(status === "success" || status === "error") && feedback ? (
              <motion.div
                key={status + feedback}
                role="alert"
                aria-live="polite"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`mb-6 rounded-xl border px-4 py-3 text-left text-sm sm:text-[15px] leading-relaxed ${
                  status === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                    : "border-accent/50 bg-accent/10 text-white/90"
                }`}
              >
                {feedback}
              </motion.div>
            ) : null}
          </AnimatePresence>

          <motion.form
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex-1 flex flex-col gap-5 sm:gap-6 w-full mx-auto"
            onSubmit={handleSubmit}
            autoComplete="on"
            name="contact"
          >
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-x-6 w-full">
              <label className="sr-only" htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Name"
                className="input"
                disabled={isSubmitting}
                aria-disabled={isSubmitting}
                required
                minLength={2}
                autoComplete="name"
              />
              <label className="sr-only" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="E-mail"
                className="input"
                disabled={isSubmitting}
                aria-disabled={isSubmitting}
                required
                autoComplete="email"
              />
            </div>

            <label className="sr-only" htmlFor="contact-subject">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Subject"
              className="input"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              required
              minLength={3}
              autoComplete="off"
            />

            <label className="sr-only" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Message..."
              className="textarea"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              required
              minLength={10}
              rows={6}
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
              <button
                type="submit"
                className="btn relative rounded-full border border-white/50 max-w-[200px] px-8 transition-[border-color,transform,box-shadow] duration-300 flex items-center justify-center overflow-hidden hover:border-accent hover:shadow-[0_12px_40px_-18px_rgba(241,48,36,0.35)] active:scale-[0.98] group disabled:opacity-55 disabled:pointer-events-none disabled:hover:border-white/50 disabled:hover:shadow-none"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                <span
                  className={`transition-all duration-500 ${
                    isSubmitting
                      ? "opacity-60"
                      : "group-hover:-translate-y-[120%] group-hover:opacity-0"
                  }`}
                >
                  {isSubmitting ? "Sending…" : "Let's talk"}
                </span>

                {!isSubmitting ? (
                  <BsArrowRight
                    className="-translate-y-[120%] opacity-0 group-hover:flex group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-300 absolute text-[22px]"
                    aria-hidden
                  />
                ) : null}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
