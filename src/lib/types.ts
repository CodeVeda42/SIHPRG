export type QuizQuestion = {
  id: number;
  question: string;
  options: {
    text: string;
    value: string;
  }[];
};

export type College = {
  id: number;
  name: string;
  location: string;
  programs: string[];
  eligibility: string;
  facilities: string[];
  cutoff: string;
};

export type TimelineEvent = {
  id: number;
  title: string;
  date: string;
  category: 'Admission' | 'Scholarship' | 'Entrance Test' | 'Counseling';
  description: string;
};

export type Roadmap = {
  id: number;
  course: string;
  careerOptions: {
    title: string;
    type: 'Government Job' | 'Private Sector' | 'Entrepreneurship' | 'Higher Studies';
    avgSalary: string;
  }[];
};

export type UserProfile = {
  name: string;
  age: number | null;
  gender: string;
  currentClass: string;
  academicInterests: string;
  careerGoals: string;
};
