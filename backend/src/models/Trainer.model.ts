import mongoose, { Document, Schema } from 'mongoose';

export interface ITrainer extends Document {
  userId: mongoose.Types.ObjectId;
  specialization: string[];
  bio: string;
  experience: number; // years
  certifications: string[];
  rating: number;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

const trainerSchema = new Schema<ITrainer>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  specialization: [{
    type: String,
    required: true
  }],
  bio: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    required: true
  },
  certifications: [{
    type: String
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  avatar: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model<ITrainer>('Trainer', trainerSchema);
