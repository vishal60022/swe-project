import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { WorkoutCard } from '@/components/WorkoutCard';
import { exercises } from '@/data/exercises';
import { muscleGroupOptions } from '@/data/exercises';
import { MuscleGroup, ExperienceLevel } from '@/data/exercises';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export default function Exercises() {
  const navigate = useNavigate();
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>('chest');
  const [experienceLevel] = useState<ExperienceLevel>('intermediate');

  const filteredExercises = exercises.filter(ex => ex.muscleGroup === selectedMuscle);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Exercise Library</h1>
          <p className="text-lg text-muted-foreground">
            Browse all available exercises by muscle group
          </p>
        </div>

        {/* Muscle Group Tabs */}
        <Tabs value={selectedMuscle} onValueChange={(value) => setSelectedMuscle(value as MuscleGroup)} className="w-full">
          <TabsList className="w-full justify-start mb-8 flex-wrap h-auto gap-2 bg-transparent">
            {muscleGroupOptions.map((muscle) => (
              <TabsTrigger
                key={muscle.id}
                value={muscle.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3"
              >
                <span className="mr-2">{muscle.icon}</span>
                {muscle.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {muscleGroupOptions.map((muscle) => (
            <TabsContent key={muscle.id} value={muscle.id} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                {filteredExercises.map((exercise, index) => (
                  <div key={exercise.id} className="animate-scale-in" style={{ animationDelay: `${index * 0.05}s` }}>
                    <WorkoutCard exercise={exercise} experienceLevel={experienceLevel} />
                  </div>
                ))}
              </div>

              {filteredExercises.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No exercises found for this muscle group.</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
