import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['member', 'coach', 'admin'], default: 'member' },
    joinedAt: { type: Date, default: () => new Date() },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    totalWorkouts: { type: Number, default: 0 },
    totalCalories: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
