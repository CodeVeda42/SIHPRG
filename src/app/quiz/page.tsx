import AppLayout from '@/components/app-layout';
import { QuizForm } from '@/components/quiz-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function QuizPage() {
  return (
    <AppLayout>
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold font-headline">Aptitude & Interest Quiz</CardTitle>
              <CardDescription>
                Answer a few questions to discover the best path for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <QuizForm />
            </CardContent>
          </Card>
        </div>
      </main>
    </AppLayout>
  );
}
