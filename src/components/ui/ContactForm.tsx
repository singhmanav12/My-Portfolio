import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactFormProps {
  fallbackEmail: string;
  formspreeEndpoint: string;
  idPrefix?: string;
  onCancel?: () => void;
  onDone?: () => void;
  onStatusChange?: (status: SubmitStatus) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  fallbackEmail,
  formspreeEndpoint,
  idPrefix = 'contact',
  onCancel,
  onDone,
  onStatusChange,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const updateStatus = (nextStatus: SubmitStatus) => {
    setStatus(nextStatus);
    onStatusChange?.(nextStatus);
  };

  const resetForm = () => {
    updateStatus('idle');
    setErrorMessage('');
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    updateStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Portfolio Message from ${trimmedName}`,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        updateStatus('success');
        return;
      }

      const apiError =
        data && Array.isArray(data.errors) && data.errors.length > 0
          ? data.errors.map((err: { message?: string }) => err.message).filter(Boolean).join(', ')
          : 'Failed to send message. Please try again or email directly.';

      updateStatus('error');
      setErrorMessage(apiError);
    } catch {
      updateStatus('error');
      setErrorMessage('Network error while sending. Please check your connection or email directly.');
    }
  };

  const mailtoSubject = encodeURIComponent(`Portfolio Message from ${name || 'Visitor'}`);
  const mailtoBody = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

  if (status === 'success') {
    return (
      <div className="space-y-6 py-4">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-slate-200">
          <CheckCircle2 size={22} className="text-[#0ea5e9] shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-bold text-white">Message sent!</p>
            <p className="text-slate-300">
              Thanks for reaching out, {name.trim()}. Your message has been delivered and I&apos;ll get back to you soon.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="btn-secondary text-sm cursor-pointer"
          >
            Send Another
          </button>
          {onDone && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                onDone();
              }}
              className="btn-primary text-sm cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === 'error' && errorMessage && (
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs">
          <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p>{errorMessage}</p>
            <a
              href={`mailto:${fallbackEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-1.5 text-[#0ea5e9] hover:underline font-medium"
            >
              <Mail size={14} /> Send via Email App instead
            </a>
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${idPrefix}-name`} className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          Name
        </label>
        <input
          id={`${idPrefix}-name`}
          name="name"
          type="text"
          required
          disabled={status === 'submitting'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-white/10 text-white placeholder:text-slate-600 text-base sm:text-sm focus:outline-none focus:border-[#0ea5e9] transition-colors disabled:opacity-60"
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          Email
        </label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          required
          disabled={status === 'submitting'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-white/10 text-white placeholder:text-slate-600 text-base sm:text-sm focus:outline-none focus:border-[#0ea5e9] transition-colors disabled:opacity-60"
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          rows={4}
          disabled={status === 'submitting'}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project, idea, or opportunity..."
          className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-white/10 text-white placeholder:text-slate-600 text-base sm:text-sm focus:outline-none focus:border-[#0ea5e9] transition-colors resize-none disabled:opacity-60"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={status === 'submitting'}
            className="btn-secondary text-sm cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary text-sm cursor-pointer disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              Sending... <Loader2 size={16} className="animate-spin" />
            </>
          ) : (
            <>
              Send Message <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
