import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  GraduationCap,
  Sparkles,
  MapPin,
  GitMerge,
  CalendarCheck,
  BookOpen,
} from 'lucide-react';
import { Logo } from '@/components/icons';

const features = [
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: 'Aptitude & Interest Quiz',
    description: 'Short MCQs to assess interests, strengths, and personality traits to recommend suitable streams.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Recommendations',
    description: 'Get AI-driven suggestions for courses, colleges, scholarships, and study materials.',
  },
  {
    icon: <MapPin className="h-8 w-8 text-primary" />,
    title: 'Government College Directory',
    description: 'A location-based college search to find programs, cut-offs, and eligibility in nearby colleges.',
  },
  {
    icon: <GitMerge className="h-8 w-8 text-primary" />,
    title: 'Course-to-Career Mapping',
    description: 'Visual roadmaps from your degree to a career, government jobs, or higher studies.',
  },
  {
    icon: <CalendarCheck className="h-8 w-8 text-primary" />,
    title: 'Timeline Tracker',
    description: 'Never miss a deadline with our notification engine for admissions, tests, and scholarships.',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Personalized Learning',
    description: 'Receive recommendations for open-source e-books and free skill-building courses.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">EduNav</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="bg-card py-20 md:py-32">
          <div className="container mx-auto px-4 text-center md:px-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              Find Your Future, Today.
            </h1>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              EduNav is your personalized career and education advisor. We help you choose the right stream, course, and college for a successful future.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/dashboard">Start Your Journey</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Everything You Need to Succeed
              </h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground">
                From finding the right course to tracking deadlines, we've got you covered.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted py-8">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-foreground" />
            <span className="text-md font-semibold text-foreground">EduNav</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} EduNav. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
