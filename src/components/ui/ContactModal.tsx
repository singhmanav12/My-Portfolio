import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ContactForm, type SubmitStatus } from './ContactForm';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  fallbackEmail: string;
  formspreeEndpoint: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  fallbackEmail,
  formspreeEndpoint,
}) => {
  const [status, setStatus] = useState<SubmitStatus>('idle');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && status !== 'submitting') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, status]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (status === 'submitting') return;
    setStatus('idle');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="glass-card bg-[#111111] border border-white/15 max-w-lg w-full max-h-[90dvh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          disabled={status === 'submitting'}
          aria-label="Close contact dialog"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-black/60 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer disabled:opacity-50"
        >
          <X size={18} />
        </button>

        <div className="mb-5 sm:mb-6 pr-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#0ea5e9] mb-2">
            Direct Message
          </p>
          <h3 id="contact-modal-title" className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            Let's Talk
          </h3>
          <p className="text-sm text-slate-400 mt-2">
            Have an idea, project, or opportunity? Drop a message below.
          </p>
        </div>

        <ContactForm
          fallbackEmail={fallbackEmail}
          formspreeEndpoint={formspreeEndpoint}
          idPrefix="contact-modal"
          onCancel={handleClose}
          onDone={handleClose}
          onStatusChange={setStatus}
        />
      </div>
    </div>
  );
};
