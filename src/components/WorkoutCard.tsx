import { Exercise, ExperienceLevel } from '@/data/exercises';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface WorkoutCardProps {
  exercise: Exercise;
  experienceLevel: ExperienceLevel;
}

export function WorkoutCard({ exercise, experienceLevel }: WorkoutCardProps) {
  const sets = exercise.sets[experienceLevel];

  return (
    <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-xl">{exercise.name}</CardTitle>
          <Badge variant={exercise.difficulty === experienceLevel ? 'default' : 'secondary'}>
            {exercise.difficulty}
          </Badge>
        </div>
        <CardDescription>{exercise.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Target:</span>
            <Badge variant="outline" className="capitalize">{exercise.muscleGroup}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Equipment:</span>
            <div className="flex flex-wrap gap-1">
              {exercise.equipment.map((eq) => (
                <Badge key={eq} variant="outline" className="text-xs capitalize">
                  {eq.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-lg font-semibold text-primary">{sets}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
