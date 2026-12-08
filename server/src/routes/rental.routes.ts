import { Router, Request, Response } from 'express';
import { RentalRequest } from '../models/rentalRequest.model';
import {
  isNonEmptyString,
  isOptionalString,
  isValidEmail,
  isValidDate,
  isValidTime,
  readJson,
  send400,
  send500,
} from '../middleware/validate';

const router = Router();

const EVENT_TYPES = [
  'Wedding',
  'Funeral',
  'School trip',
  'Church programme',
  'Corporate event',
  'Conference',
  'Family outing',
  'Group journey',
  'Business activity',
  'Other',
];

router.post('/request', async (req: Request, res: Response) => {
  try {
    const body = await readJson(req);
    if (!body) return send400(res, 'Invalid request body.');

    const {
      fullName,
      email,
      phone,
      organization,
      eventType,
      passengerCount,
      pickupLocation,
      destination,
      date,
      preferredTime,
      additionalInformation,
    } = body;

    if (!isNonEmptyString(fullName, 120)) return send400(res, 'Please provide your full name.');
    if (!isValidEmail(email)) return send400(res, 'Please provide a valid email address.');
    if (!isNonEmptyString(phone, 30)) return send400(res, 'Please provide your phone number.');
    if (!EVENT_TYPES.includes(String(eventType))) return send400(res, 'Please provide a valid event type.');
    const passengers = Number(passengerCount);
    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 1000) {
      return send400(res, 'Please provide a valid number of passengers.');
    }
    if (!isNonEmptyString(pickupLocation, 200)) return send400(res, 'Please provide a pickup location.');
    if (!isNonEmptyString(destination, 200)) return send400(res, 'Please provide a destination.');
    if (!isValidDate(date)) return send400(res, 'Please provide a valid date.');
    if (!isValidTime(preferredTime)) return send400(res, 'Please provide a valid preferred time.');
    if (!isOptionalString(organization, 200)) return send400(res, 'Organization name is too long.');
    if (!isOptionalString(additionalInformation, 5000)) {
      return send400(res, 'Additional information is too long.');
    }

    await RentalRequest.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      organization: organization ? String(organization).trim() : undefined,
      eventType: String(eventType),
      passengerCount: passengers,
      pickupLocation: String(pickupLocation).trim(),
      destination: String(destination).trim(),
      date: new Date(`${String(date)}T00:00:00Z`),
      preferredTime: preferredTime ? String(preferredTime) : undefined,
      additionalInformation: additionalInformation ? String(additionalInformation).trim() : undefined,
    });

    return res.status(201).json({ ok: true, message: 'Your bus rental request has been submitted successfully.' });
  } catch {
    return send500(res);
  }
});

export default router;
