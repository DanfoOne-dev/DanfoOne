import mongoose, { Schema, Document } from 'mongoose';

export interface IPartnershipRequest extends Document {
  organizationName: string;
  contactName: string;
  email: string;
  phone?: string;
  partnershipType: string;
  message: string;
  status: string;
  createdAt: Date;
}

const PARTNERSHIP_TYPES = [
  'Transport company',
  'Fleet operator',
  'Business / Corporate',
  'Event planner',
  'Government / Agency',
  'Strategic partner',
  'Other',
];

const partnershipRequestSchema = new Schema<IPartnershipRequest>({
  organizationName: { type: String, required: true, trim: true, maxlength: 200 },
  contactName: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
  phone: { type: String, trim: true, maxlength: 30 },
  partnershipType: { type: String, required: true, enum: PARTNERSHIP_TYPES },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: { type: String, enum: ['new', 'in-review', 'accepted', 'declined'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

partnershipRequestSchema.index({ createdAt: -1 });

export const PartnershipRequest = mongoose.model<IPartnershipRequest>('PartnershipRequest', partnershipRequestSchema);
