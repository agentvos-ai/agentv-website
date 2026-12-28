import React, { useState, useEffect, useCallback } from 'react';
import { captureLead } from '../../lib/submissions';

export interface LeadCaptureModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly assetTitle: string;
  readonly assetType: string;
  readonly downloadUrl?: string;
  readonly fileName?: string;
  readonly htmlUrl?: string;
  readonly onSuccessDownload?: () => void;
}

export const LeadCaptureModal: React.FC<LeadCaptureModalProps> = ({
  isOpen,
  onClose,
  assetTitle,
  assetType,
  downloadUrl,
  fileName,
  htmlUrl,
  onSuccessDownload,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [signedDownload, setSignedDownload] = useState<{ assetTitle: string; url: string } | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const signedDownloadUrl = signedDownload?.assetTitle === assetTitle ? signedDownload.url : null;

  const handleClose = useCallback(() => {
    setStatus('idle');
    setErrorMessage(null);
    setSignedDownload(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

  const triggerDownload = useCallback((overrideUrl?: string) => {
    const targetUrl = overrideUrl || signedDownloadUrl || downloadUrl;
    if (!targetUrl) return;
    const link = document.createElement('a');
    link.href = targetUrl;
    link.download = fileName || targetUrl.split('/').pop() || 'agentv-resource';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onSuccessDownload?.();
  }, [signedDownloadUrl, downloadUrl, fileName, onSuccessDownload]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatus('submitting');

    const assetFile = fileName || downloadUrl?.split('/').pop() || '';
    const result = await captureLead({
      name,
      email,
      company,
      role,
      assetTitle,
      assetType,
      assetFile,
      _hp: honeypot,
    });

    if (result.success) {
      const resolvedUrl = result.downloadUrl || downloadUrl || null;
      setSignedDownload(resolvedUrl ? { assetTitle, url: resolvedUrl } : null);
      setStatus('success');
      triggerDownload(resolvedUrl || undefined);
    } else {
      setStatus('error');
      setErrorMessage(result.error || 'Unable to process request. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-capture-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-navy/70 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="bg-white border border-border-light rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close download modal"
          className="absolute top-5 right-5 z-10 cursor-pointer p-1.5 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-muted transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-brand-emerald flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>
            <h3 id="lead-capture-modal-title" className="text-xl font-bold text-ink-primary">
              Your resource is ready
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Your download for <strong className="text-ink-primary">{assetTitle}</strong> has started. If it did not start automatically, use the button below.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {(signedDownloadUrl || downloadUrl) && (
                <button
                  type="button"
                  onClick={() => triggerDownload()}
                  className="px-5 py-2.5 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
                >
                  Download file
                </button>
              )}
              {htmlUrl && (
                <a
                  href={htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg border border-border-light-strong bg-white text-ink-primary text-xs font-semibold hover:bg-surface-muted transition-colors"
                >
                  Open HTML version ↗
                </a>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 relative">
            <input
              type="text"
              name="_hp"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            <div className="pr-8">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-emerald block mb-1">
                {assetType}
              </span>
              <h3 id="lead-capture-modal-title" className="text-xl font-bold text-ink-primary leading-snug">
                Access {assetTitle}
              </h3>
              <p className="text-xs text-ink-muted mt-1">
                Enter your work details to unlock the full download.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-ink-secondary">
                  Full name <span className="text-brand-emerald">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-clarity-mask="true"
                  placeholder="Jane Vance"
                  className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-ink-secondary">
                  Work email <span className="text-brand-emerald">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-clarity-mask="true"
                  placeholder="j.vance@enterprise.com"
                  className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-ink-secondary">Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  data-clarity-mask="true"
                  placeholder="Enterprise Corp"
                  className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-ink-secondary">Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  data-clarity-mask="true"
                  placeholder="VP Engineering / CISO"
                  className="w-full bg-surface-muted border border-border-light focus:border-brand-emerald text-ink-primary placeholder-ink-muted text-sm rounded-lg px-3 py-2 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3 rounded-lg bg-surface-navy hover:bg-surface-navy-overlay text-white font-semibold text-sm transition-colors disabled:opacity-50"
            >
              {status === 'submitting' ? 'Unlocking...' : 'Unlock & Download'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LeadCaptureModal;
