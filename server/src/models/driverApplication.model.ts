import mongoose, { Schema, Document } from 'mongoose';

export interface IDriverApplication extends Document {
  fullName: string;
  email?: string;
  phone: string;
  location: string;
  vehicleType: string;
  experience: string;
  additionalInformation?: string;
  status: string;
  createdAt: Date;
}

const driverApplicationSchema = new Schema<IDriverApplication>({
  fullName: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, trim: true, lowercase: true, maxlength: 200 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  vehicleType: {
    type: String,
    required: true,
    enum: ['Danfo (yellow bus)', 'Minibus / Korope', 'Coaster bus', 'Tricycle / Keke', 'Taxi / Car', 'Other'],
  },
  experience: { type: String, required: true, trim: true, maxlength: 60 },
  additionalInformation: { type: String, trim: true, maxlength: 5000 },
  status: { type: String, enum: ['new', 'in-review', 'approved', 'rejected'], default: 'new' },
  createdAt: { type: Date, default: Date.now },
});

driverApplicationSchema.index({ createdAt: -1 });

export const DriverApplication = mongoose.model<IDriverApplication>('DriverApplication', driverApplicationSchema);
