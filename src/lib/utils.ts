/* ═══════════════════════════════════════════════════════════
   SOCIAL FINDER + COFRE — Utility Functions
   ═══════════════════════════════════════════════════════════ */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// ── Tailwind merge utility ──

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Currency formatting (COP) ──

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ── Rating formatting ──

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

// ── Trust level ──

export function getTrustLevel(score: number): { label: string; color: string } {
  if (score >= 80) {
    return { label: 'Alto', color: 'text-verde-crecimiento' };
  }
  if (score >= 50) {
    return { label: 'Medio', color: 'text-oro' };
  }
  return { label: 'Básico', color: 'text-muted-foreground' };
}

// ── Slugify ──

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9]+/g, '-')     // Replace non-alphanumeric with hyphen
    .replace(/(^-|-$)/g, '')         // Remove leading/trailing hyphens
    .replace(/-+/g, '-');            // Collapse multiple hyphens
}

// ── WhatsApp link ──

export function getWhatsAppLink(phone: string, message?: string): string {
  const clean = phone.replace(/[^0-9]/g, '');
  const encoded = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${clean}${encoded ? `?text=${encoded}` : ''}`;
}

// ── Instagram link ──

export function getInstagramLink(handle: string): string {
  const clean = handle.replace('@', '').replace(/https?:\/\/(www\.)?instagram\.com\//, '');
  return `https://instagram.com/${clean}`;
}

// ── Time ago (Spanish) ──

export function timeAgo(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return 'hace un momento';
  if (diffMin < 2) return 'hace 1 minuto';
  if (diffMin < 60) return `hace ${diffMin} minutos`;
  if (diffHr < 2) return 'hace 1 hora';
  if (diffHr < 24) return `hace ${diffHr} horas`;
  if (diffDay < 2) return 'hace 1 día';
  if (diffDay < 30) return `hace ${diffDay} días`;
  if (diffMonth < 2) return 'hace 1 mes';
  if (diffMonth < 12) return `hace ${diffMonth} meses`;
  if (diffYear < 2) return 'hace 1 año';
  return `hace ${diffYear} años`;
}

// ── Truncate text ──

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + '...';
}
