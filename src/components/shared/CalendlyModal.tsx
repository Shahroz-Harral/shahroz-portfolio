import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { CalendlyWidget } from './CalendlyWidget';
import { useModalDialog } from './useModalDialog';

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalendlyModal: React.FC<CalendlyModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="calendly-dialog-title"
      className="m-auto w-[min(94vw,760px)] max-h-[90vh] rounded-[24px] bg-white dark:bg-[#111714] text-[#111916] dark:text-[#F3F5F4] border border-black/[0.08] dark:border-white/15 shadow-2xl p-0 overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06] dark:border-white/10">
        <div>
          <h2 id="calendly-dialog-title" className="font-display text-lg sm:text-xl font-bold tracking-tight">
            Book an AI Strategy Call
          </h2>
          <p className="text-xs text-[#60645E] dark:text-[#9BA3A0]">
            Select a 30-minute slot or email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-emerald-700 dark:text-[#34D399]">
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {SITE_CONFIG.calendlyUrl && (
            <a
              href={SITE_CONFIG.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono border border-black/10 dark:border-white/15 hover:border-emerald-500/50 transition-colors"
            >
              Open Tab ↗
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling modal"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-[#60645E] dark:text-[#9BA3A0] hover:text-[#111916] dark:hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
        {isOpen && <CalendlyWidget active={isOpen} minHeight={580} />}
      </div>
    </dialog>
  );
};
