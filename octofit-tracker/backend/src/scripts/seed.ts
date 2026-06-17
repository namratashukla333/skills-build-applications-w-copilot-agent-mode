import mongoose from 'mongoose';
import { User } from '../models/user.ts';
import { Team } from '../models/team.ts';
import { Activity } from '../models/activity.ts';
import { Workout } from '../models/workout.ts';
import { Leaderboard } from '../models/leaderboard.ts';

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

async function seed() {
  console.log('Seed the octofit_db database with test data');

  await mongoose.connect(mongoUri);
  await mongoose.connection.dropDatabase();

  const teamA = await Team.create({
    name: 'Velocity Vikings',
    description: 'A competitive team focused on speed and endurance.',
    activeChallenge: true
  });

  const teamB = await Team.create({
    name: 'Core Crusaders',
    description: 'Strength and consistency champions.',
    activeChallenge: false
  });

  const users = await User.create([
    {
      name: 'Ariana Wells',
      email: 'ariana@octofit.com',
      role: 'member',
      team: teamA._id,
      totalWorkouts: 28,
      totalCalories: 11250
    },
    {
      name: 'Miles Chen',
      email: 'miles@octofit.com',
      role: 'member',
      team: teamA._id,
      totalWorkouts: 34,
      totalCalories: 13890
    },
    {
      name: 'Nia Patel',
      email: 'nia@octofit.com',
      role: 'coach',
      team: teamB._id,
      totalWorkouts: 22,
      totalCalories: 8900
    }
  ]);

  teamA.members = [users[0]._id, users[1]._id];
  teamB.members = [users[2]._id];
  await teamA.save();
  await teamB.save();

  const workouts = await Workout.create([
    {
      title: 'Morning HIIT Blast',
      description: 'A high-intensity interval training circuit for maximum calorie burn.',
      intensity: 'high',
      durationMinutes: 30,
      muscleGroups: ['legs', 'core', 'cardio'],
      exercises: [
        { name: 'Jump squats', sets: 4, reps: '15' },
        { name: 'Burpees', sets: 4, reps: '12' },
        { name: 'Mountain climbers', sets: 4, reps: '30 sec' }
      ]
    },
    {
      title: 'Lunchtime Stretch Flow',
      description: 'A mobility routine to refresh the body and reduce tension.',
      intensity: 'low',
      durationMinutes: 20,
      muscleGroups: ['back', 'shoulders', 'full body'],
      exercises: [
        { name: 'Cat-cow stretch', sets: 3, reps: '12' },
        { name: 'Downward dog', sets: 3, reps: '30 sec' },
        { name: 'Child pose', sets: 2, reps: '60 sec' }
      ]
    }
  ]);

  const activities = await Activity.create([
    {
      user: users[0]._id,
      team: teamA._id,
      type: 'Run',
      durationMinutes: 45,
      caloriesBurned: 540,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      notes: 'Tempo run with hills.'
    },
    {
      user: users[1]._id,
      team: teamA._id,
      type: 'Cycling',
      durationMinutes: 60,
      caloriesBurned: 780,
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      notes: 'Outdoor road ride with sprints.'
    },
    {
      user: users[2]._id,
      team: teamB._id,
      type: 'Strength Training',
      durationMinutes: 55,
      caloriesBurned: 620,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      notes: 'Upper body power session.'
    }
  ]);

  await Leaderboard.create([
    {
      user: users[1]._id,
      team: teamA._id,
      category: 'distance',
      rank: 1,
      score: 920
    },
    {
      user: users[0]._id,
      team: teamA._id,
      category: 'consistency',
      rank: 2,
      score: 870
    },
    {
      user: users[2]._id,
      team: teamB._id,
      category: 'strength',
      rank: 3,
      score: 780
    }
  ]);

  console.log('Seed data created:');
  console.log(`- Users: ${users.length}`);
  console.log(`- Teams: 2`);
  console.log(`- Workouts: ${workouts.length}`);
  console.log(`- Activities: ${activities.length}`);
  console.log(`- Leaderboard entries: 3`);

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seed script failed:', error);
  process.exit(1);
});
