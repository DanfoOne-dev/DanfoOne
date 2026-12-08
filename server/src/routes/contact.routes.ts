import { Router, Request, Response } from 'express';
import { ContactMessage } from '../models/contactMessage.model';
import {
  isNonEmptyString,
  isOptionalString,
  isValidEmail,
  readJson,
  send400,
  send500,
} from '../middleware/validate';

const router = Router();

const CATEGORIES = [
  'General enquiry',
  'Driver enquiry',
  'Fleet enquiry',
  'Bus rental',
  'Partnership',
  'Support',
  'Other',
];

router.post('/', async (req: Request, res: Response) => {
  try {
    const body = await readJson(req);
    if (!body) return send400(res, 'Invalid request body.');

    const { name, email, subject, message, phone, category } = body;

    if (!isNonEmptyString(name, 120)) return send400(res, 'Please provide your full name.');
    if (!isValidEmail(email)) return send400(res, 'Please provide a valid email address.');
    if (!isNonEmptyString(subject, 200)) return send400(res, 'Please provide a subject.');
    if (!isNonEmptyString(message, 5000)) return send400(res, 'Please provide a message.');
    if (!isOptionalString(phone, 30)) return send400(res, 'Please provide a valid phone number.');
    if (category !== undefined && category !== null && category !== '' && !CATEGORIES.includes(String(category))) {
      return send400(res, 'Please provide a valid category.');
    }

    await ContactMessage.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : undefined,
      subject: String(subject).trim(),
      category: category ? String(category) : 'General enquiry',
      message: String(message).trim(),
    });

    return res.status(201).json({ ok: true, message: 'Your message has been sent successfully.' });
  } catch {
    return send500(res);
  }
});

export default router;
