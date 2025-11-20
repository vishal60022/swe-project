import { Button } from '@/components/ui/button';
import { ArrowRight, Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/20 to-background" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground mb-6 animate-scale-in">
          <Dumbbell className="w-4 h-4" />
          <span className="text-sm font-medium">AI-Powered Workout Generator</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Build Your Perfect
          <br />
          Workout Routine
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Generate personalized workout plans based on your equipment, goals, and experience level. Start training smarter today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 bg-primary hover:bg-primary-hover transition-all duration-200 shadow-lg hover:shadow-xl"
            onClick={() => navigate('/generator')}
          >
            Generate Workout
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 hover:bg-secondary transition-all duration-200"
            onClick={() => navigate('/exercises')}
          >
            Browse Exercises
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30+</div>
            <div className="text-sm text-muted-foreground">Exercises</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">6</div>
            <div className="text-sm text-muted-foreground">Muscle Groups</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">∞</div>
            <div className="text-sm text-muted-foreground">Combinations</div>
          </div>
        </div>
      </div>
    </section>
  );
}
