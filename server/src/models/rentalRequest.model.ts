import mongoose, { Schema, Document } from 'mongoose';

export interface IRentalRequest extends Document {
  fullName: string;
  email: string;
  phone: string;
  organization?: string;
  eventType: string;
  passengerCount: number;
  pickupLocation: string;
  destination: string;
  date: Date;
  preferredTime?: string;
  additionalInformation?: string;
  status: string;
  createdAt: Date;
}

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

const rentalRequestSchema = new Schema<IRentalRequest>({
  fullName: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  organization: { type: String, trim: true, maxlength: 200 },
  eventType: { type: String, required: true, enum: EVENT_TYPES },
  passengerCount: { type: Number, required: true, min: 1, max: 1000 },
  pickupLocation: { type: String, required: true, trim: true, maxlength: 200 },
  destination: { type: String, required: true, trim: true, maxlength: 200 },
  date: { type: Date, required: true },
  preferredTime: { type: String, trim: true },
  additionalInformation: { type: String, trim: true, maxlength: 5000 },
  status: { type: String, enum: ['new', 'in-review', 'confirmed', 'completed', 'cancelled'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

rentalRequestSchema.index({ createdAt: -1 });

export const RentalRequest = mongoose.model<IRentalRequest>('RentalRequest', rentalRequestSchema);
