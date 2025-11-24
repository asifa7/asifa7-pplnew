import type { WorkoutTemplate } from '../types.ts';
import { allExercisesMap } from './allExercises';

export interface ExplorePlan {
  id: string;
  title: string;
  author: string;
  description: string;
  image: string;
  templates: WorkoutTemplate[];
  tags: string[];
}

// Helper to find exercise ID by name (case-insensitive, partial match)
const findExId = (name: string): string => {
    for (const [id, exercise] of allExercisesMap.entries()) {
        if (exercise.name.toLowerCase().includes(name.toLowerCase())) {
            return id;
        }
    }
    console.warn(`Exercise not found for: ${name}. Using fallback.`);
    return 'chest_4'; // Fallback to Bench Press
};


export const EXPLORE_PLANS: ExplorePlan[] = [
  {
    id: 'plan_ppl_ultimate',
    title: "Ultimate Push Pull Legs Split",
    author: "Community Favorite",
    description: "A comprehensive 6-day PPL split focusing on strength and hypertrophy, with two distinct workouts for each category to ensure balanced development.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
    tags: ['Muscle Building', 'Advanced', '6-Day Split'],
    templates: [
      {
        id: 'tpl_push1',
        title: 'Push 1',
        dayOfWeek: 'Monday',
        exercises: [
          { exerciseId: findExId('Bench Press'), defaultSets: 4, defaultReps: '4-6' },
          { exerciseId: findExId('Seated Dumbbell Shoulder Press'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Incline Dumbbell Press'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Cable Lateral Raise'), defaultSets: 4, defaultReps: '12-15' },
          { exerciseId: findExId('Overhead Cable Triceps Extension'), defaultSets: 3, defaultReps: '10-15' },
          { exerciseId: findExId('Tricep Pushdown With Rope'), defaultSets: 3, defaultReps: '10-15' },
        ]
      },
      {
        id: 'tpl_pull1',
        title: 'Pull 1',
        dayOfWeek: 'Tuesday',
        exercises: [
          { exerciseId: findExId('Pull-Up'), defaultSets: 4, defaultReps: 'Failure' },
          { exerciseId: findExId('Barbell Row'), defaultSets: 3, defaultReps: '6-10' },
          { exerciseId: findExId('Lat Pulldown With Neutral Grip'), defaultSets: 3, defaultReps: '10-12' },
          { exerciseId: findExId('Face Pull'), defaultSets: 4, defaultReps: '15-20' },
          { exerciseId: findExId('Barbell Curl'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Hammer Curl'), defaultSets: 3, defaultReps: '10-15' },
        ]
      },
      {
        id: 'tpl_legs1',
        title: 'Legs 1',
        dayOfWeek: 'Wednesday',
        exercises: [
          { exerciseId: findExId('Squat'), defaultSets: 4, defaultReps: '4-6' },
          { exerciseId: findExId('Romanian Deadlift'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Leg Press'), defaultSets: 3, defaultReps: '10-15' },
          { exerciseId: findExId('Lying Leg Curl'), defaultSets: 3, defaultReps: '12-15' },
          { exerciseId: findExId('Standing Calf Raise'), defaultSets: 4, defaultReps: '10-15' },
        ]
      },
       {
        id: 'tpl_push2',
        title: 'Push 2',
        dayOfWeek: 'Thursday',
        exercises: [
          { exerciseId: findExId('Overhead Press'), defaultSets: 4, defaultReps: '5-8' },
          { exerciseId: findExId('Incline Bench Press'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Machine Chest Fly'), defaultSets: 3, defaultReps: '12-15' },
          { exerciseId: findExId('Dumbbell Lateral Raise'), defaultSets: 4, defaultReps: '12-15' },
          { exerciseId: findExId('EZ Bar Lying Triceps Extension'), defaultSets: 3, defaultReps: '10-15' },
          { exerciseId: findExId('Close-Grip Push-Up'), defaultSets: 3, defaultReps: 'Failure' },
        ]
      },
      {
        id: 'tpl_pull2',
        title: 'Pull 2',
        dayOfWeek: 'Friday',
        exercises: [
          { exerciseId: findExId('Deadlift'), defaultSets: 3, defaultReps: '4-6' },
          { exerciseId: findExId('Dumbbell Row'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Close-Grip Lat Pulldown'), defaultSets: 3, defaultReps: '10-12' },
          { exerciseId: findExId('Reverse Machine Fly'), defaultSets: 4, defaultReps: '15-20' },
          { exerciseId: findExId('Incline Dumbbell Curl'), defaultSets: 3, defaultReps: '10-15' },
          { exerciseId: findExId('Dumbbell Preacher Curl'), defaultSets: 3, defaultReps: '10-15' },
        ]
      },
      {
        id: 'tpl_legs2',
        title: 'Legs 2',
        dayOfWeek: 'Saturday',
        exercises: [
          { exerciseId: findExId('Front Squat'), defaultSets: 4, defaultReps: '6-10' },
          { exerciseId: findExId('Glute Ham Raise'), defaultSets: 3, defaultReps: '8-12' },
          { exerciseId: findExId('Bulgarian Split Squat'), defaultSets: 3, defaultReps: '10-15' },
          { exerciseId: findExId('Leg Extension'), defaultSets: 3, defaultReps: '12-15' },
          { exerciseId: findExId('Seated Calf Raise'), defaultSets: 4, defaultReps: '15-20' },
        ]
      },
    ]
  }
];
