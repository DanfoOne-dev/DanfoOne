import { Router, Request, Response } from 'express';
import { PartnershipRequest } from '../models/partnershipRequest.model';
import {
  isNonEmptyString,
  isOptionalString,
  isValidEmail,
  readJson,
  send400,
  send500,
} from '../middleware/validate';

const router = Router();

const PARTNERSHIP_TYPES = [
  'Transport company',
  'Fleet operator',
  'Business / Corporate',
  'Event planner',
  'Government / Agency',
  'Strategic partner',
  'Other',
];

router.post('/request', async (req: Request, res: Response) => {
  try {
    const body = await readJson(req);
    if (!body) return send400(res, 'Invalid request body.');

    const { organizationName, contactName, email, phone, partnershipType, message } = body;

    if (!isNonEmptyString(organizationName, 200)) return send400(res, 'Please provide your organization name.');
    if (!isNonEmptyString(contactName, 120)) return send400(res, 'Please provide a contact name.');
    if (!isValidEmail(email)) return send400(res, 'Please provide a valid email address.');
    if (!PARTNERSHIP_TYPES.includes(String(partnershipType))) {
      return send400(res, 'Please provide a valid partnership type.');
    }
    if (!isNonEmptyString(message, 5000)) return send400(res, 'Please provide a message.');
    if (!isOptionalString(phone, 30)) return send400(res, 'Please provide a valid phone number.');

    await PartnershipRequest.create({
      organizationName: String(organizationName).trim(),
      contactName: String(contactName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : undefined,
      partnershipType: String(partnershipType),
      message: String(message).trim(),
    });

    return res.status(201).json({ ok: true, message: 'Your partnership proposal has been submitted successfully.' });
  } catch {
    return send500(res);
  }
});

export default router;
