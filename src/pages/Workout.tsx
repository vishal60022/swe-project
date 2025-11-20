import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { WorkoutCard } from '@/components/WorkoutCard';
import { WorkoutPlan } from '@/utils/workoutGenerator';
import { ArrowLeft, RotateCcw, Clock, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Workout() {
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<WorkoutPlan | null>(null);

  useEffect(() => {
    const storedWorkout = sessionStorage.getItem('currentWorkout');
    if (storedWorkout) {
      setWorkout(JSON.parse(storedWorkout));
    } else {
      navigate('/generator');
    }
  }, [navigate]);

  if (!workout) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate('/generator')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button variant="outline" onClick={() => navigate('/generator')}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Generate New
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Workout Plan</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Complete all exercises for an effective training session
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              {workout.totalExercises} Exercises
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <Clock className="w-4 h-4 mr-2" />
              ~{workout.estimatedDuration} minutes
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm capitalize">
              {workout.difficulty} Level
            </Badge>
          </div>
        </div>

        {/* Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {workout.exercises.map((exercise, index) => (
            <div key={`${exercise.id}-${index}`} className="animate-scale-in" style={{ animationDelay: `${index * 0.05}s` }}>
              <WorkoutCard exercise={exercise} experienceLevel={workout.difficulty} />
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="mt-12 p-6 bg-accent/50 rounded-lg animate-fade-in">
          <h3 className="font-semibold text-lg mb-3">Workout Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Warm up for 5-10 minutes before starting</li>
            <li>• Rest 60-90 seconds between sets</li>
            <li>• Focus on proper form over speed</li>
            <li>• Stay hydrated throughout your workout</li>
            <li>• Cool down and stretch after completing all exercises</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
