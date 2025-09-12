'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { quizQuestions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function QuizForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  const totalQuestions = quizQuestions.length;
  const progress = ((currentStep + 1) / totalQuestions) * 100;
  const currentQuestion = quizQuestions[currentStep];

  const handleNext = () => {
    if (answers[currentQuestion.id]) {
      setError(null);
      if (currentStep < totalQuestions - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Finish quiz
        const quizResults = Object.values(answers).reduce((acc, value) => {
            acc[value] = (acc[value] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        
        const summary = Object.entries(quizResults)
            .map(([key, value]) => `${key}: ${value} point(s)`)
            .join(', ');

        localStorage.setItem('quizResults', summary);
        router.push('/recommendations');
      }
    } else {
      setError('Please select an option.');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSelectOption = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
    setError(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <Progress value={progress} className="w-full" />
        <p className="text-center text-sm text-muted-foreground mt-2">
          Question {currentStep + 1} of {totalQuestions}
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-6 text-center">
            {currentQuestion.question}
          </h3>
          <RadioGroup
            value={answers[currentQuestion.id] || ''}
            onValueChange={handleSelectOption}
            className="space-y-4"
          >
            {currentQuestion.options.map((option) => (
              <Label
                key={option.value}
                htmlFor={option.value}
                className={cn(
                    "flex items-center space-x-3 rounded-md border p-4 transition-all hover:bg-accent/50",
                    answers[currentQuestion.id] === option.value ? "bg-accent/80 border-primary" : ""
                )}
              >
                <RadioGroupItem value={option.value} id={option.value} />
                <span>{option.text}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {error && <p className="text-center text-sm font-medium text-destructive">{error}</p>}

      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={handleNext}>
          {currentStep === totalQuestions - 1 ? 'Finish' : 'Next'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
