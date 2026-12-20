import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { useModalDialog } from './useModalDialog';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="privacy-dialog-title"
      className="m-auto w-[min(92vw,600px)] max-h-[85vh] rounded-[24px] bg-white dark:bg-[#111714] text-[#111916] dark:text-[#F3F5F4] border border-black/[0.08] dark:border-white/15 shadow-2xl p-0 overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06] dark:border-white/10">
        <h2 id="privacy-dialog-title" className="font-display text-lg font-bold tracking-tight">
          Privacy Policy &amp; Terms
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Privacy and Terms modal"
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-[#60645E] dark:text-[#9BA3A0] hover:text-[#111916] dark:hover:text-white transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="p-6 overflow-y-auto max-h-[calc(85vh-72px)] space-y-4 text-sm text-[#60645E] dark:text-[#9BA3A0] leading-relaxed">
        <p>
          <strong className="text-[#111916] dark:text-[#F3F5F4]">MetricDevs.com</strong> respects your privacy.
          Information submitted through our Contact Us form or Calendly scheduling integration (such as your name,
          business email, and project summary) is used solely to respond to your inquiry and scope potential
          engineering engagements.
        </p>
        <p>
          We do not sell, rent, or distribute client contact information to third parties. Theme preference
          (<code>light</code> or <code>dark</code>) is stored locally in your browser via <code>localStorage</code> without advertising trackers.
        </p>
        <p>
          All content, software architectures, and technical materials on MetricDevs.com are provided for
          informational purposes. Project deliverables, intellectual property ownership, and confidentiality terms are
          governed by mutually executed client agreements.
        </p>
        <p className="text-xs font-mono pt-2 border-t border-black/[0.06] dark:border-white/10">
          Questions or data deletion requests:{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-emerald-800 dark:text-[#34D399] underline">
            {SITE_CONFIG.email}
          </a>
        </p>
      </div>
    </dialog>
  );
};
