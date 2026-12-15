import { Mail } from "lucide-react";
import type { FormEvent } from "react";

const contactAddress = import.meta.env.VITE_CONTACT_EMAIL || "hello@wanderlogue.com";
const fieldClass = "w-full mt-1 px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-forest/30 text-sm";

export default function ContactForm() {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(form.get("subject")));
    const body = encodeURIComponent(String(form.get("message")));
    window.location.href = `mailto:${contactAddress}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={openDraft} className="space-y-5 bg-white rounded-3xl border border-sand/60 p-6 md:p-8 shadow-card">
      <p className="text-forest text-sm">
        Send questions and suggestions to <a className="underline underline-offset-2 break-all" href={`mailto:${contactAddress}`}>{contactAddress}</a>.
      </p>
      <label className="block text-sm text-forest font-semibold">
        Subject
        <input name="subject" required maxLength={120} className={fieldClass} />
      </label>
      <label className="block text-sm text-forest font-semibold">
        Message
        <textarea name="message" rows={5} required maxLength={1000} className={fieldClass} />
      </label>
      <button type="submit" className="w-full py-3 bg-forest hover:bg-forest-light text-sand rounded-xl font-semibold flex items-center justify-center gap-2">
        <Mail className="w-4 h-4" /> Open email draft
      </button>
      <p className="text-xs text-muted-foreground text-center">Review and send your message in your email app.</p>
    </form>
  );
}
