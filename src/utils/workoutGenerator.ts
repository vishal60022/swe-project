import { exercises, Exercise, MuscleGroup, Equipment, ExperienceLevel } from '@/data/exercises';

export interface WorkoutPlan {
  exercises: Exercise[];
  estimatedDuration: number;
  difficulty: ExperienceLevel;
  totalExercises: number;
}

export function generateWorkout(
  selectedEquipment: Equipment[],
  selectedMuscles: MuscleGroup[],
  experienceLevel: ExperienceLevel
): WorkoutPlan {
  // Filter exercises based on equipment and muscle groups
  let filteredExercises = exercises.filter(exercise => {
    // Check if exercise uses available equipment
    const hasEquipment = exercise.equipment.some(eq => 
      selectedEquipment.includes(eq)
    );
    
    // Check if exercise targets selected muscle groups
    const targetsMuscle = selectedMuscles.includes(exercise.muscleGroup);
    
    return hasEquipment && targetsMuscle;
  });

  // If no exercises found with strict filtering, try with just muscle groups
  if (filteredExercises.length === 0) {
    filteredExercises = exercises.filter(exercise =>
      selectedMuscles.includes(exercise.muscleGroup)
    );
  }

  // Prioritize exercises matching experience level
  const sortedExercises = [...filteredExercises].sort((a, b) => {
    const aMatches = a.difficulty === experienceLevel;
    const bMatches = b.difficulty === experienceLevel;
    if (aMatches && !bMatches) return -1;
    if (!aMatches && bMatches) return 1;
    return 0;
  });

  // Select 4-6 exercises per muscle group
  const selectedExercises: Exercise[] = [];
  const exercisesPerMuscle = experienceLevel === 'beginner' ? 3 : experienceLevel === 'intermediate' ? 4 : 5;

  selectedMuscles.forEach(muscle => {
    const muscleExercises = sortedExercises
      .filter(ex => ex.muscleGroup === muscle)
      .slice(0, exercisesPerMuscle);
    selectedExercises.push(...muscleExercises);
  });

  // Calculate estimated duration (roughly 2-3 minutes per exercise including rest)
  const estimatedDuration = selectedExercises.length * 3;

  return {
    exercises: selectedExercises,
    estimatedDuration,
    difficulty: experienceLevel,
    totalExercises: selectedExercises.length
  };
}
