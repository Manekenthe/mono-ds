import type * as React from 'react';

export type ToastType = 'default' | 'success' | 'warning' | 'error' | 'info' | 'loading';

export interface ToastAction {
  label: string;
  onClick?: () => void;
}

export interface ToastOptions {
  /** Pass the same id again to update an existing toast (e.g. loading -> success). */
  id?: string | number;
  description?: React.ReactNode;
  /** Milliseconds before it closes. Infinity keeps it open. Default 4000, loading stays open. */
  duration?: number;
  action?: ToastAction;
  closable?: boolean;
}

export interface ToastData extends ToastOptions {
  id: string | number;
  type: ToastType;
  title: React.ReactNode;
  closing?: boolean;
}

let toasts: ToastData[] = [];
let counter = 0;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

export const toastStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  getSnapshot: () => toasts,
  getServerSnapshot: () => toasts,
};

function create(type: ToastType, title: React.ReactNode, opts: ToastOptions = {}) {
  const id = opts.id ?? ++counter;
  const data: ToastData = { ...opts, id, type, title, closing: false };
  const exists = toasts.some((t) => t.id === id);
  toasts = exists ? toasts.map((t) => (t.id === id ? data : t)) : [...toasts, data];
  emit();
  return id;
}

function dismiss(id?: string | number) {
  const ids = id === undefined ? toasts.map((t) => t.id) : [id];
  toasts = toasts.map((t) => (ids.includes(t.id) ? { ...t, closing: true } : t));
  emit();
  // let the exit animation (150ms) play, then drop them
  setTimeout(() => {
    toasts = toasts.filter((t) => !ids.includes(t.id) || !t.closing);
    emit();
  }, 160);
}

export const toast = Object.assign(
  (title: React.ReactNode, opts?: ToastOptions) => create('default', title, opts),
  {
    success: (title: React.ReactNode, opts?: ToastOptions) => create('success', title, opts),
    warning: (title: React.ReactNode, opts?: ToastOptions) => create('warning', title, opts),
    error: (title: React.ReactNode, opts?: ToastOptions) => create('error', title, opts),
    info: (title: React.ReactNode, opts?: ToastOptions) => create('info', title, opts),
    loading: (title: React.ReactNode, opts?: ToastOptions) => create('loading', title, opts),
    dismiss,
  },
);

