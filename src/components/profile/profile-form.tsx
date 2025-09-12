'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { UserProfile } from '@/lib/types';

const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(10, { message: 'Age must be at least 10.' }).max(100).nullable(),
  gender: z.string().min(1, { message: 'Please select a gender.' }),
  currentClass: z.string().min(1, { message: 'Please select your class.' }),
  academicInterests: z.string().min(10, { message: 'Interests must be at least 10 characters.' }),
  careerGoals: z.string().min(10, { message: 'Goals must be at least 10 characters.' }),
});

const defaultProfile: UserProfile = {
  name: 'John Doe',
  age: 17,
  gender: 'Male',
  currentClass: 'Class 12',
  academicInterests: 'Physics, Artificial Intelligence, and Robotics',
  careerGoals: 'To become a machine learning engineer at a top tech company.',
};

export function ProfileForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      age: null,
      gender: '',
      currentClass: '',
      academicInterests: '',
      careerGoals: '',
    },
  });

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    const initialProfile = savedProfile ? JSON.parse(savedProfile) : defaultProfile;
    form.reset(initialProfile);
  }, [form]);

  function onSubmit(data: z.infer<typeof profileSchema>) {
    localStorage.setItem('userProfile', JSON.stringify(data));
    toast({
      title: 'Profile Updated',
      description: 'Your information has been saved successfully.',
    });
    // Trigger a window event to notify other components of the change
    window.dispatchEvent(new Event('profileUpdated'));
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="17" {...field} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Gender</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="currentClass"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Class/Year</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your class" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Class 10">Class 10</SelectItem>
                  <SelectItem value="Class 11">Class 11</SelectItem>
                  <SelectItem value="Class 12">Class 12</SelectItem>
                  <SelectItem value="Graduate">Graduate</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="academicInterests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Academic Interests</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Quantum Physics, Creative Writing" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="careerGoals"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Career Goals</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Become a data scientist, start a non-profit" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">Save Changes</Button>
      </form>
    </Form>
  );
}
