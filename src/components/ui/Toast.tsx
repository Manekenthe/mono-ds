import * as React from 'react';
import { createPortal } from 'react-dom';
import { Spinner } from './Spinner';
import { toast, toastStore, type ToastData, type ToastType } from './toast-store';

export { toast };
export type { ToastOptions, ToastType } from './toast-store';

function IconInformation() {
  return <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><polygon points="17 22 17 14 13 14 13 16 15 16 15 22 12 22 12 24 20 24 20 22 17 22"/><path d="M16,8a1.5,1.5,0,1,0,1.5,1.5A1.5,1.5,0,0,0,16,8Z"/><path d="M16,30A14,14,0,1,1,30,16,14,14,0,0,1,16,30ZM16,4A12,12,0,1,0,28,16,12,12,0,0,0,16,4Z"/></svg>;
}
function IconCheckmark() {
  return <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><polygon points="14 21.414 9 16.413 10.413 15 14 18.586 21.585 11 23 12.415 14 21.414"/><path d="M16,2A14,14,0,1,0,30,16,14,14,0,0,0,16,2Zm0,26A12,12,0,1,1,28,16,12,12,0,0,1,16,28Z"/></svg>;
}
function IconWarning() {
  return <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16,2A14,14,0,1,0,30,16,14,14,0,0,0,16,2Zm0,26A12,12,0,1,1,28,16,12,12,0,0,1,16,28Z"/><rect x="15" y="8" width="2" height="11"/><path d="M16,22a1.5,1.5,0,1,0,1.5,1.5A1.5,1.5,0,0,0,16,22Z"/></svg>;
}
function IconError() {
  return <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16,2C8.2,2,2,8.2,2,16s6.2,14,14,14s14-6.2,14-14S23.8,2,16,2z M16,28C9.4,28,4,22.6,4,16S9.4,4,16,4s12,5.4,12,12S22.6,28,16,28z"/><polygon points="21.4,23 16,17.6 10.6,23 9,21.4 14.4,16 9,10.6 10.6,9 16,14.4 21.4,9 23,10.6 17.6,16 23,21.4"/></svg>;
}
function IconCloseLarge() {
  return <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><polygon points="17.4141 16 26 7.4141 24.5859 6 16 14.5859 7.4143 6 6 7.4141 14.5859 16 6 24.5859 7.4143 26 16 17.4141 24.5859 26 26 24.5859 17.4141 16"/></svg>;
}

// same tones as Alert
const tones: Record<ToastType, { bg: string; border: string; icon: string }> = {
  default: { bg: '#1A1A1A', border: '#2A2A2A', icon: '#A0A0A0' },
  loading: { bg: '#1A1A1A', border: '#2A2A2A', icon: '#A0A0A0' },
  info: { bg: '#11171E', border: '#0071FC', icon: '#0071FC' },
  success: { bg: '#131B16', border: '#22C55E', icon: '#22C55E' },
  warning: { bg: '#1C1612', border: '#E36209', icon: '#E36209' },
  error: { bg: '#1D1515', border: '#EF4444', icon: '#EF4444' },
};

function ToastIcon({ type }: { type: ToastType }) {
  switch (type) {
    case 'success': return <IconCheckmark />;
    case 'warning': return <IconWarning />;
    case 'error': return <IconError />;
    case 'info': return <IconInformation />;
    case 'loading': return <Spinner size={16} label="Loading" />;
    default: return null;
  }
}

const DEFAULT_DURATION = 4000;

function ToastItem({ data }: { data: ToastData }) {
  const { id, type, title, description, action, closable, closing } = data;
  const [paused, setPaused] = React.useState(false);
  const tone = tones[type];
  const hasIcon = type !== 'default';
  const duration = data.duration ?? (type === 'loading' ? Infinity : DEFAULT_DURATION);

  React.useEffect(() => {
    if (paused || closing || !Number.isFinite(duration)) return;
    const t = setTimeout(() => toast.dismiss(id), duration);
    return () => clearTimeout(t);
    // restart the timer when the toast is updated
  }, [paused, closing, duration, id, type, title, description]);

  return (
    <div
      className="mono-toast font-mono"
      data-state={closing ? 'closed' : 'open'}
      data-type={type}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        pointerEvents: 'auto',
        boxSizing: 'border-box',
        width: '100%',
        background: tone.bg,
        border: `1px solid ${tone.border}`,
        borderRadius: 12,
        padding: 16,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: hasIcon ? 8 : 0 }}>
        {hasIcon && <span style={{ display: 'flex', flexShrink: 0, color: tone.icon }}><ToastIcon type={type} /></span>}
        <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 500, color: '#FFFFFF' }}>{title}</span>
        {closable && (
          <button
            type="button"
            aria-label="Close"
            onClick={() => toast.dismiss(id)}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#FFFFFF', display: 'flex', flexShrink: 0, padding: 0 }}
          >
            <IconCloseLarge />
          </button>
        )}
      </div>
      {description && (
        <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: '20px', fontWeight: 500, color: '#A0A0A0', paddingLeft: hasIcon ? 24 : 0 }}>
          {description}
        </p>
      )}
      {action && (
        <div style={{ marginTop: 12, paddingLeft: hasIcon ? 24 : 0 }}>
          <button
            type="button"
            onClick={() => {
              action.onClick?.();
              toast.dismiss(id);
            }}
            style={{ background: '#FFFFFF', color: '#121212', borderRadius: 4, padding: '2px 8px', fontSize: 12, lineHeight: '20px', fontWeight: 500, fontFamily: 'inherit', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => (e.currentTarget.style.background = '#DFDFDF')}
            onMouseOut={(e) => (e.currentTarget.style.background = '#FFFFFF')}
          >
            {action.label}
          </button>
        </div>
      )}
    </div>
  );
}

/** Mount once near the root of the app. Toasts appear at the bottom right and stack upwards. */
export function Toaster() {
  const toasts = React.useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot, toastStore.getServerSnapshot);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div
      role="region"
      aria-label="Notifications"
      style={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 100,
        width: 380,
        maxWidth: 'calc(100vw - 48px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        pointerEvents: 'none',
      }}
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} data={t} />
      ))}
    </div>,
    document.body,
  );
}
