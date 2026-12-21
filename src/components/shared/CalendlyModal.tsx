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
      className="m-auto w-[min(94vw,760px)] max-h-[90vh] rounded-[24px] bg-[var(--card)] text-[var(--heading)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] p-0 overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--line)]">
        <div>
          <h2 id="calendly-dialog-title" className="font-display text-lg sm:text-xl font-bold tracking-tight text-[var(--heading)]">
            Book an AI Strategy Call
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Select a 30-minute slot or email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[var(--hl-text)]">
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
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono font-semibold border border-[var(--line-strong)] text-[var(--heading)] hover:bg-[#D4FF3F] hover:text-[#111111] hover:border-[#111111]/20 transition-colors"
            >
              Open Tab ↗
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling modal"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--card-2)] text-[var(--muted)] hover:text-[var(--heading)] transition-colors cursor-pointer"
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
