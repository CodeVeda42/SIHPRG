import AppLayout from '@/components/app-layout';
import { roadmaps } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  GitMerge,
  Briefcase,
  TrendingUp,
  BookOpen,
  Building,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const iconMap = {
  'Government Job': <Building className="h-4 w-4" />,
  'Private Sector': <Briefcase className="h-4 w-4" />,
  'Higher Studies': <BookOpen className="h-4 w-4" />,
  'Entrepreneurship': <TrendingUp className="h-4 w-4" />,
};

export default function RoadmapPage() {
  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Course-to-Career Roadmaps
          </h1>
        </div>
        <p className="text-muted-foreground">
          Visualize your journey from degree to dream job. Select a course to see where it can take you.
        </p>

        <div className="space-y-8">
          {roadmaps.map((roadmap) => (
            <Card key={roadmap.id} className="shadow-md">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <GitMerge className="h-6 w-6 text-primary" />
                  {roadmap.course}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {roadmap.careerOptions.map((option) => (
                    <Card key={option.title} className="bg-muted/50">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-base font-semibold flex items-center gap-2">
                          {iconMap[option.type]}
                          {option.title}
                        </CardTitle>
                        <CardDescription>
                          <Badge variant="outline">{option.type}</Badge>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-semibold text-foreground">Avg. Salary:</span> {option.avgSalary}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </AppLayout>
  );
}
