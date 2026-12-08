import { Request, Response } from 'express';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isNonEmptyString(v: unknown, max: number): v is string {
  return typeof v === 'string' && v.trim().length > 0 && v.length <= max;
}

export function isOptionalString(v: unknown, max: number): boolean {
  return v === undefined || v === null || v === '' || (typeof v === 'string' && v.length <= max);
}

export function isValidEmail(v: unknown): v is string {
  return typeof v === 'string' && v.length <= 200 && EMAIL_RE.test(v);
}

export function isValidDate(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime());
}

export function isValidTime(v: unknown): boolean {
  return v === undefined || v === null || v === '' || (typeof v === 'string' && /^\d{2}:\d{2}$/.test(v));
}

export function send400(res: Response, message: string) {
  return res.status(400).json({ ok: false, message });
}

export function send500(res: Response) {
  return res.status(500).json({ ok: false, message: 'Something went wrong on our side. Please try again later.' });
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) return null;
  return req.body as Record<string, unknown>;
}
