export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'abs' | 'full-body';
export type Equipment = 'none' | 'dumbbells' | 'barbell' | 'resistance-bands' | 'yoga-mat' | 'pull-up-bar';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment[];
  difficulty: ExperienceLevel;
  description: string;
  sets: {
    beginner: string;
    intermediate: string;
    advanced: string;
  };
}

export const exercises: Exercise[] = [
  // Chest exercises
  {
    id: 'push-ups',
    name: 'Push-ups',
    muscleGroup: 'chest',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'beginner',
    description: 'Classic bodyweight exercise targeting chest, shoulders, and triceps.',
    sets: {
      beginner: '3 sets × 8-10 reps',
      intermediate: '4 sets × 12-15 reps',
      advanced: '5 sets × 20-25 reps'
    }
  },
  {
    id: 'dumbbell-press',
    name: 'Dumbbell Chest Press',
    muscleGroup: 'chest',
    equipment: ['dumbbells'],
    difficulty: 'intermediate',
    description: 'Effective chest builder using dumbbells for greater range of motion.',
    sets: {
      beginner: '3 sets × 8-10 reps',
      intermediate: '4 sets × 10-12 reps',
      advanced: '5 sets × 12-15 reps'
    }
  },
  {
    id: 'dumbbell-flyes',
    name: 'Dumbbell Flyes',
    muscleGroup: 'chest',
    equipment: ['dumbbells'],
    difficulty: 'intermediate',
    description: 'Isolation exercise for chest stretch and contraction.',
    sets: {
      beginner: '3 sets × 10 reps',
      intermediate: '4 sets × 12 reps',
      advanced: '4 sets × 15 reps'
    }
  },

  // Back exercises
  {
    id: 'pull-ups',
    name: 'Pull-ups',
    muscleGroup: 'back',
    equipment: ['pull-up-bar'],
    difficulty: 'intermediate',
    description: 'Upper body compound exercise targeting back and biceps.',
    sets: {
      beginner: '3 sets × 3-5 reps',
      intermediate: '4 sets × 8-10 reps',
      advanced: '5 sets × 12-15 reps'
    }
  },
  {
    id: 'dumbbell-rows',
    name: 'Dumbbell Rows',
    muscleGroup: 'back',
    equipment: ['dumbbells'],
    difficulty: 'beginner',
    description: 'Build thickness in your back with controlled rowing motion.',
    sets: {
      beginner: '3 sets × 10 reps',
      intermediate: '4 sets × 12 reps',
      advanced: '5 sets × 15 reps'
    }
  },
  {
    id: 'superman',
    name: 'Superman Hold',
    muscleGroup: 'back',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'beginner',
    description: 'Bodyweight exercise for lower back strength and stability.',
    sets: {
      beginner: '3 sets × 15-20 seconds',
      intermediate: '4 sets × 30 seconds',
      advanced: '5 sets × 45 seconds'
    }
  },

  // Legs exercises
  {
    id: 'squats',
    name: 'Bodyweight Squats',
    muscleGroup: 'legs',
    equipment: ['none'],
    difficulty: 'beginner',
    description: 'Fundamental lower body exercise for overall leg development.',
    sets: {
      beginner: '3 sets × 12-15 reps',
      intermediate: '4 sets × 20 reps',
      advanced: '5 sets × 25-30 reps'
    }
  },
  {
    id: 'dumbbell-squats',
    name: 'Goblet Squats',
    muscleGroup: 'legs',
    equipment: ['dumbbells'],
    difficulty: 'intermediate',
    description: 'Weighted squat variation holding dumbbell at chest.',
    sets: {
      beginner: '3 sets × 10 reps',
      intermediate: '4 sets × 12 reps',
      advanced: '5 sets × 15 reps'
    }
  },
  {
    id: 'lunges',
    name: 'Walking Lunges',
    muscleGroup: 'legs',
    equipment: ['none', 'dumbbells'],
    difficulty: 'beginner',
    description: 'Dynamic leg exercise for strength and balance.',
    sets: {
      beginner: '3 sets × 10 reps per leg',
      intermediate: '4 sets × 12 reps per leg',
      advanced: '5 sets × 15 reps per leg'
    }
  },

  // Shoulders exercises
  {
    id: 'dumbbell-press',
    name: 'Dumbbell Shoulder Press',
    muscleGroup: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 'beginner',
    description: 'Build strong shoulders with overhead pressing motion.',
    sets: {
      beginner: '3 sets × 8-10 reps',
      intermediate: '4 sets × 10-12 reps',
      advanced: '5 sets × 12-15 reps'
    }
  },
  {
    id: 'lateral-raises',
    name: 'Lateral Raises',
    muscleGroup: 'shoulders',
    equipment: ['dumbbells', 'resistance-bands'],
    difficulty: 'beginner',
    description: 'Isolation exercise for shoulder width and definition.',
    sets: {
      beginner: '3 sets × 12 reps',
      intermediate: '4 sets × 15 reps',
      advanced: '4 sets × 20 reps'
    }
  },
  {
    id: 'pike-push-ups',
    name: 'Pike Push-ups',
    muscleGroup: 'shoulders',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'intermediate',
    description: 'Bodyweight shoulder exercise with elevated hips.',
    sets: {
      beginner: '3 sets × 6-8 reps',
      intermediate: '4 sets × 10-12 reps',
      advanced: '5 sets × 15 reps'
    }
  },

  // Arms exercises
  {
    id: 'dumbbell-curls',
    name: 'Dumbbell Bicep Curls',
    muscleGroup: 'arms',
    equipment: ['dumbbells'],
    difficulty: 'beginner',
    description: 'Classic bicep builder with controlled curling motion.',
    sets: {
      beginner: '3 sets × 10-12 reps',
      intermediate: '4 sets × 12-15 reps',
      advanced: '5 sets × 15-20 reps'
    }
  },
  {
    id: 'tricep-dips',
    name: 'Tricep Dips',
    muscleGroup: 'arms',
    equipment: ['none'],
    difficulty: 'intermediate',
    description: 'Bodyweight exercise for tricep strength and size.',
    sets: {
      beginner: '3 sets × 6-8 reps',
      intermediate: '4 sets × 10-12 reps',
      advanced: '5 sets × 15-20 reps'
    }
  },
  {
    id: 'resistance-band-curls',
    name: 'Resistance Band Curls',
    muscleGroup: 'arms',
    equipment: ['resistance-bands'],
    difficulty: 'beginner',
    description: 'Build biceps with constant tension from resistance bands.',
    sets: {
      beginner: '3 sets × 12-15 reps',
      intermediate: '4 sets × 15-20 reps',
      advanced: '5 sets × 20-25 reps'
    }
  },

  // Abs exercises
  {
    id: 'plank',
    name: 'Plank Hold',
    muscleGroup: 'abs',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'beginner',
    description: 'Core stabilization exercise for overall abdominal strength.',
    sets: {
      beginner: '3 sets × 30 seconds',
      intermediate: '4 sets × 60 seconds',
      advanced: '5 sets × 90 seconds'
    }
  },
  {
    id: 'crunches',
    name: 'Crunches',
    muscleGroup: 'abs',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'beginner',
    description: 'Targeted ab exercise for upper abdominal development.',
    sets: {
      beginner: '3 sets × 15 reps',
      intermediate: '4 sets × 20 reps',
      advanced: '5 sets × 30 reps'
    }
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    muscleGroup: 'abs',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'intermediate',
    description: 'Dynamic core exercise with cardio benefits.',
    sets: {
      beginner: '3 sets × 20 reps',
      intermediate: '4 sets × 30 reps',
      advanced: '5 sets × 40 reps'
    }
  },
  {
    id: 'leg-raises',
    name: 'Leg Raises',
    muscleGroup: 'abs',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'intermediate',
    description: 'Lower ab focused exercise for core strength.',
    sets: {
      beginner: '3 sets × 10 reps',
      intermediate: '4 sets × 15 reps',
      advanced: '5 sets × 20 reps'
    }
  },

  // Full body exercises
  {
    id: 'burpees',
    name: 'Burpees',
    muscleGroup: 'full-body',
    equipment: ['none', 'yoga-mat'],
    difficulty: 'intermediate',
    description: 'Full body conditioning exercise combining strength and cardio.',
    sets: {
      beginner: '3 sets × 8 reps',
      intermediate: '4 sets × 12 reps',
      advanced: '5 sets × 20 reps'
    }
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    muscleGroup: 'full-body',
    equipment: ['none'],
    difficulty: 'beginner',
    description: 'Cardio exercise for warm-up and conditioning.',
    sets: {
      beginner: '3 sets × 30 seconds',
      intermediate: '4 sets × 45 seconds',
      advanced: '5 sets × 60 seconds'
    }
  },
];

export const equipmentOptions = [
  { id: 'none', name: 'No Equipment', icon: '🏃' },
  { id: 'dumbbells', name: 'Dumbbells', icon: '🏋️' },
  { id: 'barbell', name: 'Barbell', icon: '💪' },
  { id: 'resistance-bands', name: 'Resistance Bands', icon: '🎯' },
  { id: 'yoga-mat', name: 'Yoga Mat', icon: '🧘' },
  { id: 'pull-up-bar', name: 'Pull-up Bar', icon: '🔥' },
];

export const muscleGroupOptions = [
  { id: 'chest', name: 'Chest', icon: '💪', color: 'from-red-400 to-red-600' },
  { id: 'back', name: 'Back', icon: '🦾', color: 'from-blue-400 to-blue-600' },
  { id: 'legs', name: 'Legs', icon: '🦵', color: 'from-green-400 to-green-600' },
  { id: 'shoulders', name: 'Shoulders', icon: '🏋️', color: 'from-yellow-400 to-yellow-600' },
  { id: 'arms', name: 'Arms', icon: '💪', color: 'from-purple-400 to-purple-600' },
  { id: 'abs', name: 'Abs', icon: '🎯', color: 'from-orange-400 to-orange-600' },
  { id: 'full-body', name: 'Full Body', icon: '🔥', color: 'from-pink-400 to-pink-600' },
];
