
'use client';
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
  ArrowRight,
  ChevronDown,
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
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
            <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">EduNav</span>
            </Link>
            <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
                <Link href="/dashboard">Log In</Link>
            </Button>
            <Button asChild>
                <Link href="/dashboard">Get Started <ArrowRight className="ml-2" /></Link>
            </Button>
            </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative flex h-screen min-h-[700px] items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-primary/10 z-0"></div>
           <div className="absolute inset-0 z-[-1] opacity-5 [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#2074d4_100%)]"></div>

          <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
            <h1 className="animate-fade-in-up text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-7xl font-headline [animation-delay:0.2s]">
              Where Ambition Meets Opportunity.
            </h1>
            <p className="animate-fade-in-up mx-auto mt-6 max-w-[700px] text-muted-foreground md:text-xl [animation-delay:0.4s]">
              EduNav is your one-stop personalized career and education advisor. We empower students to choose the right stream, course, and college for a successful future.
            </p>
            <div className="animate-fade-in-up mt-8 [animation-delay:0.6s]">
              <Button size="lg" asChild>
                <Link href="/dashboard">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <ChevronDown className="h-8 w-8 text-muted-foreground animate-bounce" />
          </div>
        </section>

        <section id="features" className="py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-foreground">
                Everything You Need to Succeed
              </h2>
              <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground">
                From finding the right course to tracking deadlines, we've got you covered.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <Card 
                  key={feature.title} 
                  className="group flex transform flex-col bg-background/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-background"
                >
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-lg text-foreground">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

         <section className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-foreground">Your Personal Career Navigator</h2>
                        <p className="text-muted-foreground md:text-lg">Stop guessing, start planning. EduNav provides a clear path from your current class to your dream career, with personalized guidance every step of the way.</p>
                        <Button asChild size="lg">
                            <Link href="/quiz">Take the Aptitude Quiz <ArrowRight className="ml-2" /></Link>
                        </Button>
                    </div>
                    <div className="rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-8 shadow-lg">
                        <blockquote className="text-lg font-semibold leading-snug text-foreground">
                            “EduNav helped me discover a passion for data science I never knew I had. The roadmap feature showed me exactly which courses to take and what skills to build. It’s been a game-changer.”
                        </blockquote>
                        <div className="mt-6">
                            <p className="font-semibold text-foreground">Priya Sharma</p>
                            <p className="text-sm text-muted-foreground">Class 12 Student, Future Data Scientist</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-muted py-8">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-foreground" />
            <span className="text-md font-semibold text-foreground">EduNav</span>
          </div>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#features" className="hover:text-foreground">Features</Link>
            <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
            <Link href="/profile" className="hover:text-foreground">Profile</Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} EduNav. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
