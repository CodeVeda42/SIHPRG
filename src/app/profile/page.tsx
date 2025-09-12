import AppLayout from '@/components/app-layout';
import { ProfileForm } from '@/components/profile/profile-form';
import { LearningRecommendations } from '@/components/profile/learning-recommendations';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  return (
    <AppLayout>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            My Profile
          </h1>
          <p className="text-muted-foreground">
            Manage your personal information and learning preferences.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Your Details</CardTitle>
                <CardDescription>
                  This information helps us personalize your experience.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProfileForm />
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Personalized Learning</CardTitle>
                    <CardDescription>
                        Free e-books and courses based on your goals.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <LearningRecommendations />
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
