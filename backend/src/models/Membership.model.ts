import mongoose, { Document, Schema } from 'mongoose';

export interface IMembership extends Document {
  userId: mongoose.Types.ObjectId;
  planName: string;
  startDate: Date;
  endDate: Date;
  price: number;
  status: 'active' | 'expired' | 'cancelled';
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

const membershipSchema = new Schema<IMembership>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  planName: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'cancelled'],
    default: 'active'
  },
  features: [{
    type: String
  }]
}, {
  timestamps: true
});

export default mongoose.model<IMembership>('Membership', membershipSchema);
