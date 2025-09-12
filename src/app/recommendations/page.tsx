import AppLayout from '@/components/app-layout';
import { RecommendationResults } from '@/components/recommendation-results';

export default function RecommendationsPage() {
  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Your Personalized Recommendations
          </h1>
        </div>
        <RecommendationResults />
      </main>
    </AppLayout>
  );
}
