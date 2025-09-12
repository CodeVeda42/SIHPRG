import AppLayout from '@/components/app-layout';
import { colleges } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Building, GraduationCap } from 'lucide-react';

export default function CollegesPage() {
  // In a real app, this would be stateful and filter the list
  const filteredColleges = colleges;

  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Government College Directory
            </h1>
            <p className="text-muted-foreground">
              Find the right college and course for you.
            </p>
          </div>
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by college, location, or program..."
              className="pl-8"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredColleges.map((college) => (
            <Card key={college.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="font-headline text-lg flex items-start gap-2">
                    <Building className="h-5 w-5 mt-1 text-primary shrink-0" />
                    <span>{college.name}</span>
                </CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                  <MapPin className="h-4 w-4" />
                  {college.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground"/>
                    Popular Programs
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {college.programs.map((program) => (
                      <Badge key={program} variant="secondary">
                        {program}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Info</h4>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Eligibility:</span> {college.eligibility}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Cut-off:</span> {college.cutoff}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </AppLayout>
  );
}
