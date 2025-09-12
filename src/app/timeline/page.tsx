import AppLayout from '@/components/app-layout';
import { timelineEvents } from '@/lib/data';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarPlus } from 'lucide-react';

const categoryColors = {
  Admission: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
  Scholarship: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
  'Entrance Test': 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800',
  Counseling: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800',
};

export default function TimelinePage() {
  // Sort events by date
  const sortedEvents = [...timelineEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Timeline Tracker
          </h1>
        </div>
        <p className="text-muted-foreground">
          Never miss an important date. Here's your academic calendar.
        </p>

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-0.5 bg-border"></div>
          <div className="space-y-8">
            {sortedEvents.map((event) => (
              <div key={event.id} className="relative flex items-start gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background border-2 border-primary z-10">
                    <span className="text-lg font-bold text-primary">{new Date(event.date).getDate()}</span>
                </div>
                <Card className="flex-1">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                {new Date(event.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </p>
                            <CardTitle className="font-headline text-lg mt-1">{event.title}</CardTitle>
                        </div>
                        <Badge className={`whitespace-nowrap ${categoryColors[event.category]}`}>{event.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardDescription className="px-6 pb-4">
                    {event.description}
                  </CardDescription>
                  <div className="px-6 pb-4">
                    <Button variant="outline" size="sm">
                        <CalendarPlus className="mr-2 h-4 w-4" />
                        Add to Calendar
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
