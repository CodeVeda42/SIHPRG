import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  PencilRuler,
  Sparkles,
  School,
  GitMerge,
  CalendarClock,
  User,
  ArrowRight,
} from 'lucide-react';
import AppLayout from '@/components/app-layout';

const features = [
  {
    icon: <PencilRuler className="h-6 w-6" />,
    title: 'Take the Aptitude Quiz',
    description: 'Discover your strengths and get stream recommendations.',
    href: '/quiz',
    cta: 'Start Quiz',
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: 'AI Recommendations',
    description: 'View career paths and courses tailored just for you.',
    href: '/recommendations',
    cta: 'View Now',
  },
  {
    icon: <School className="h-6 w-6" />,
    title: 'Find Colleges',
    description: 'Explore government colleges near you and check eligibility.',
    href: '/colleges',
    cta: 'Explore',
  },
  {
    icon: <GitMerge className="h-6 w-6" />,
    title: 'Career Roadmaps',
    description: 'Visualize the journey from your chosen course to a career.',
    href: '/roadmap',
    cta: 'See Paths',
  },
];

const timeline = [
  {
    date: 'Aug 15',
    event: 'EAPCET 2024 Application Deadline',
  },
  {
    date: 'Aug 20',
    event: 'DOST Phase 1 Counseling starts',
  },
  {
    date: 'Sep 01',
    event: 'Jagananna Vidya Deevena application window opens',
  },
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Welcome, Student!
          </h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {feature.title}
                </CardTitle>
                <div className="text-primary">{feature.icon}</div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={feature.href}>
                    {feature.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Upcoming Deadlines</CardTitle>
              <CardDescription>
                Stay on top of your application schedule.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeline.map((item) => (
                  <div key={item.event} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-col items-center justify-center rounded-md bg-muted">
                      <span className="text-xs font-medium">{item.date.split(' ')[0]}</span>
                      <span className="text-sm font-bold">{item.date.split(' ')[1]}</span>
                    </div>
                    <p className="flex-1 text-sm text-muted-foreground pt-1.5">
                      {item.event}
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-6 w-full" asChild>
                <Link href="/timeline">View Full Timeline</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Profile</CardTitle>
              <CardDescription>
                Keep your information updated for the best recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-4">
                <User className="h-16 w-16 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Completing your profile helps our AI provide more accurate guidance.
              </p>
              <Button className="w-full" asChild>
                <Link href="/profile">Go to Profile</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </AppLayout>
  );
}
