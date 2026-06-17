import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    intensity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    durationMinutes: { type: Number, required: true },
    muscleGroups: [{ type: String, required: true }],
    exercises: [
      {
        name: { type: String, required: true },
        sets: { type: Number, required: true },
        reps: { type: String, required: true }
      }
    ]
  },
  { timestamps: true }
);

export const Workout = mongoose.model('Workout', workoutSchema);
