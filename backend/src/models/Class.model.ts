import mongoose, { Document, Schema } from 'mongoose';

export interface IClass extends Document {
  name: string;
  description: string;
  trainerId: mongoose.Types.ObjectId;
  schedule: Date;
  duration: number; // in minutes
  capacity: number;
  enrolledUsers: mongoose.Types.ObjectId[];
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  createdAt: Date;
  updatedAt: Date;
}

const classSchema = new Schema<IClass>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  trainerId: {
    type: Schema.Types.ObjectId,
    ref: 'Trainer',
    required: true
  },
  schedule: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  capacity: {
    type: Number,
    required: true
  },
  enrolledUsers: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  category: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  }
}, {
  timestamps: true
});

export default mongoose.model<IClass>('Class', classSchema);
