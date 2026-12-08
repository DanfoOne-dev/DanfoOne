import { Router, Request, Response } from 'express';
import { DriverApplication } from '../models/driverApplication.model';
import {
  isNonEmptyString,
  isOptionalString,
  isValidEmail,
  readJson,
  send400,
  send500,
} from '../middleware/validate';

const router = Router();

const VEHICLE_TYPES = [
  'Danfo (yellow bus)',
  'Minibus / Korope',
  'Coaster bus',
  'Tricycle / Keke',
  'Taxi / Car',
  'Other',
];

router.post('/apply', async (req: Request, res: Response) => {
  try {
    const body = await readJson(req);
    if (!body) return send400(res, 'Invalid request body.');

    const { fullName, phone, location, vehicleType, experience, email, additionalInformation } = body;

    if (!isNonEmptyString(fullName, 120)) return send400(res, 'Please provide your full name.');
    if (!isNonEmptyString(phone, 30)) return send400(res, 'Please provide your phone number.');
    if (!isNonEmptyString(location, 120)) return send400(res, 'Please provide your location.');
    if (!VEHICLE_TYPES.includes(String(vehicleType))) return send400(res, 'Please provide a valid vehicle type.');
    if (!isNonEmptyString(experience, 60)) return send400(res, 'Please provide your driving experience.');
    if (email !== undefined && email !== null && email !== '' && !isValidEmail(email)) {
      return send400(res, 'Please provide a valid email address.');
    }
    if (!isOptionalString(additionalInformation, 5000)) {
      return send400(res, 'Additional information is too long.');
    }

    await DriverApplication.create({
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      location: String(location).trim(),
      vehicleType: String(vehicleType),
      experience: String(experience).trim(),
      email: email ? String(email).trim().toLowerCase() : undefined,
      additionalInformation: additionalInformation ? String(additionalInformation).trim() : undefined,
    });

    return res.status(201).json({ ok: true, message: 'Your driver application has been submitted successfully.' });
  } catch {
    return send500(res);
  }
});

export default router;
