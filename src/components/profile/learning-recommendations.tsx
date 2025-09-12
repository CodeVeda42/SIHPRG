'use client';

import { useEffect, useState, useCallback } from 'react';
import { getPersonalizedLearningRecommendations } from '@/lib/actions';
import type { PersonalizedLearningRecommendationsOutput } from '@/ai/flows/personalized-learning-recommendations';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BookOpen, Video, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-6 w-1/3 mb-4" />
        <div className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
          <Skeleton className="h-5 w-full" />
        </div>
      </div>
      <div>
        <Skeleton className="h-6 w-1/3 mb-4" />
        <div className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/6" />
        </div>
      </div>
    </div>
  );
}

export function LearningRecommendations() {
  const [recommendations, setRecommendations] = useState<PersonalizedLearningRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const savedProfile = localStorage.getItem('userProfile');
    if (!savedProfile) {
      setError('Please complete your profile to get learning recommendations.');
      setIsLoading(false);
      return;
    }

    const { academicInterests, careerGoals } = JSON.parse(savedProfile);
    if (!academicInterests || !careerGoals) {
        setError('Please fill in your academic interests and career goals in your profile.');
        setIsLoading(false);
        return;
    }

    try {
      const result = await getPersonalizedLearningRecommendations({
        academicInterests,
        careerGoals,
      });

      if (result.success && result.data) {
        setRecommendations(result.data);
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
    } catch (e) {
      setError('Failed to fetch recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecommendations();
    
    // Listen for profile updates
    const handleProfileUpdate = () => fetchRecommendations();
    window.addEventListener('profileUpdated', handleProfileUpdate);

    return () => {
        window.removeEventListener('profileUpdated', handleProfileUpdate);
    }
  }, [fetchRecommendations]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error}
          <Button variant="link" onClick={fetchRecommendations} className="p-0 h-auto ml-2">Try again</Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (!recommendations) {
    return <p>No recommendations available at this time.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold flex items-center gap-2 mb-3 font-headline">
          <BookOpen className="h-5 w-5 text-primary" />
          Recommended E-Books
        </h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          {recommendations.eBooks.map((book, i) => (
            <li key={i}>{book}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-semibold flex items-center gap-2 mb-3 font-headline">
          <Video className="h-5 w-5 text-primary" />
          Recommended Skill-Building Courses
        </h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          {recommendations.skillBuildingCourses.map((course, i) => (
            <li key={i}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
