import express from 'express';
import mongoose from 'mongoose';
import { User } from './models/user.ts';
import { Team } from './models/team.ts';
import { Activity } from './models/activity.ts';
import { Workout } from './models/workout.ts';
import { Leaderboard } from './models/leaderboard.ts';

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 8000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;
const apiUrl = codespaceName
  ? `https://${codespaceName}-8000.githubpreview.dev`
  : `http://localhost:${port}`;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', apiUrl });
});

app.get('/api/users/', async (_req, res) => {
  const users = await User.find().populate('team', 'name');
  res.json({ message: 'Users retrieved successfully', data: users });
});

app.get('/api/teams/', async (_req, res) => {
  const teams = await Team.find().populate('members', 'name email');
  res.json({ message: 'Teams retrieved successfully', data: teams });
});

app.get('/api/activities/', async (_req, res) => {
  const activities = await Activity.find()
    .populate('user', 'name email')
    .populate('team', 'name');
  res.json({ message: 'Activities retrieved successfully', data: activities });
});

app.get('/api/leaderboard/', async (_req, res) => {
  const leaderboard = await Leaderboard.find()
    .populate('user', 'name email')
    .populate('team', 'name')
    .sort({ rank: 1 });
  res.json({ message: 'Leaderboard retrieved successfully', data: leaderboard });
});

app.get('/api/workouts/', async (_req, res) => {
  const workouts = await Workout.find();
  res.json({ message: 'Workouts retrieved successfully', data: workouts });
});

app.listen(port, async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
  }
  console.log(`Backend running on ${apiUrl}`);
});
