import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dateOfBirth?: Date;
  membershipId?: mongoose.Types.ObjectId;
  role: 'user' | 'admin' | 'trainer';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  membershipId: {
    type: Schema.Types.ObjectId,
    ref: 'Membership'
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'trainer'],
    default: 'user'
  }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', userSchema);
