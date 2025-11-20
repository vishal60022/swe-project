import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { equipmentOptions, muscleGroupOptions } from '@/data/exercises';
import { Equipment, MuscleGroup, ExperienceLevel } from '@/data/exercises';
import { generateWorkout } from '@/utils/workoutGenerator';
import { ArrowLeft, Zap } from 'lucide-react';
import { toast } from 'sonner';

export default function Generator() {
  const navigate = useNavigate();
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment[]>(['none']);
  const [selectedMuscles, setSelectedMuscles] = useState<MuscleGroup[]>([]);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('beginner');

  const toggleEquipment = (equipment: Equipment) => {
    setSelectedEquipment(prev => 
      prev.includes(equipment) 
        ? prev.filter(e => e !== equipment)
        : [...prev, equipment]
    );
  };

  const toggleMuscle = (muscle: MuscleGroup) => {
    setSelectedMuscles(prev =>
      prev.includes(muscle)
        ? prev.filter(m => m !== muscle)
        : [...prev, muscle]
    );
  };

  const handleGenerate = () => {
    if (selectedMuscles.length === 0) {
      toast.error('Please select at least one muscle group');
      return;
    }

    const workout = generateWorkout(selectedEquipment as Equipment[], selectedMuscles, experienceLevel);
    
    if (workout.exercises.length === 0) {
      toast.error('No exercises found for this combination. Try different settings.');
      return;
    }

    // Store workout in sessionStorage and navigate
    sessionStorage.setItem('currentWorkout', JSON.stringify(workout));
    navigate('/workout');
  };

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
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Generate Your Workout</h1>
          <p className="text-lg text-muted-foreground">
            Select your available equipment, target muscles, and experience level
          </p>
        </div>

        <div className="space-y-8">
          {/* Equipment Selection */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Available Equipment</CardTitle>
              <CardDescription>Select all equipment you have access to</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {equipmentOptions.map((equipment) => (
                  <button
                    key={equipment.id}
                    onClick={() => toggleEquipment(equipment.id as Equipment)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:scale-105 ${
                      selectedEquipment.includes(equipment.id as Equipment)
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{equipment.icon}</div>
                    <div className="font-medium">{equipment.name}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Muscle Groups */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Target Muscle Groups</CardTitle>
              <CardDescription>Choose which muscles you want to train</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {muscleGroupOptions.map((muscle) => (
                  <button
                    key={muscle.id}
                    onClick={() => toggleMuscle(muscle.id as MuscleGroup)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:scale-105 ${
                      selectedMuscles.includes(muscle.id as MuscleGroup)
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{muscle.icon}</div>
                    <div className="font-medium">{muscle.name}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience Level */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Experience Level</CardTitle>
              <CardDescription>Select your current fitness level</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(['beginner', 'intermediate', 'advanced'] as ExperienceLevel[]).map((level) => (
                  <button
                    key={level}
                    onClick={() => setExperienceLevel(level)}
                    className={`p-6 rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
                      experienceLevel === level
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold text-lg capitalize mb-1">{level}</div>
                    <div className="text-sm text-muted-foreground">
                      {level === 'beginner' && 'New to fitness or returning after a break'}
                      {level === 'intermediate' && 'Consistent training for 6+ months'}
                      {level === 'advanced' && 'Experienced athlete with 2+ years training'}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Generate Button */}
          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleGenerate}
              className="text-lg px-12 py-6 bg-primary hover:bg-primary-hover transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Zap className="w-5 h-5 mr-2" />
              Generate My Workout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
