import type { QuizQuestion, College, TimelineEvent, Roadmap } from './types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which of these subjects do you enjoy the most?',
    options: [
      { text: 'Physics, Chemistry, Math', value: 'pcm' },
      { text: 'Physics, Chemistry, Biology', value: 'pcb' },
      { text: 'Accounting, Business Studies', value: 'commerce' },
      { text: 'History, Political Science', value: 'arts' },
      { text: 'Working with hands, building things', value: 'vocational' },
    ],
  },
  {
    id: 2,
    question: 'What kind of problems do you like to solve?',
    options: [
      { text: 'Logical puzzles and complex calculations', value: 'pcm' },
      { text: 'Understanding living organisms and natural systems', value: 'pcb' },
      { text: 'Analyzing financial data and market trends', value: 'commerce' },
      { text: 'Interpreting social behaviors and historical events', value: 'arts' },
      { text: 'Fixing mechanical or electronic devices', value: 'vocational' },
    ],
  },
  {
    id: 3,
    question: 'In your free time, you are most likely to be found...',
    options: [
      { text: 'Building a computer or coding', value: 'pcm' },
      { text: 'Gardening or learning about animals', value: 'pcb' },
      { text: 'Reading about business news or the stock market', value: 'commerce' },
      { text: 'Visiting a museum or reading a novel', value: 'arts' },
      { text: 'Tinkering with a car engine or woodworking', value: 'vocational' },
    ],
  },
  {
    id: 4,
    question: 'Which career sounds most appealing to you?',
    options: [
      { text: 'Software Engineer or Scientist', value: 'pcm' },
      { text: 'Doctor or Environmental Researcher', value: 'pcb' },
      { text: 'Chartered Accountant or Investment Banker', value: 'commerce' },
      { text: 'Journalist or Archaeologist', value: 'arts' },
      { text: 'Electrician or a skilled technician', value: 'vocational' },
    ],
  },
];

export const colleges: College[] = [
    {
        id: 1,
        name: "Govt. Degree College, Anantapur",
        location: "Anantapur, Andhra Pradesh",
        programs: ["B.Sc (MPC)", "B.Com (General)", "B.A (HEP)"],
        eligibility: "Intermediate (10+2) pass with minimum 50% marks.",
        facilities: ["Library", "Labs", "Hostel", "Internet"],
        cutoff: "Varies by course"
    },
    {
        id: 2,
        name: "S.V. Government Arts & Science College, Tirupati",
        location: "Tirupati, Andhra Pradesh",
        programs: ["B.Sc (BZC)", "B.Sc (MSCS)", "B.Com (Computers)"],
        eligibility: "Intermediate (10+2) in relevant stream.",
        facilities: ["Library", "Computer Labs", "Sports Ground"],
        cutoff: "Based on merit"
    },
    {
        id: 3,
        name: "Government College for Men (A), Kadapa",
        location: "Kadapa, Andhra Pradesh",
        programs: ["B.A (History)", "B.Sc (Statistics)", "B.Com"],
        eligibility: "10+2 or equivalent.",
        facilities: ["Hostel", "Library", "Canteen"],
        cutoff: "As per govt. norms"
    },
    {
        id: 4,
        name: "P.R. Government College (A), Kakinada",
        location: "Kakinada, Andhra Pradesh",
        programs: ["B.Sc (Electronics)", "B.A (Special Telugu)", "B.Com (Vocational)"],
        eligibility: "Intermediate from a recognized board.",
        facilities: ["Digital Library", "Well-equipped labs", "Wi-fi campus"],
        cutoff: "Merit-based"
    },
    {
        id: 5,
        name: "Aditya Government Degree College, Kakinada",
        location: "Kakinada, Andhra Pradesh",
        programs: ["BBA", "BCA", "B.Sc (Data Science)"],
        eligibility: "Intermediate (10+2) with Mathematics as a subject for BCA/Data Science.",
        facilities: ["Modern Classrooms", "Labs", "Library"],
        cutoff: "Direct admission"
    },
    {
        id: 6,
        name: "Government Polytechnic, Visakhapatnam",
        location: "Visakhapatnam, Andhra Pradesh",
        programs: ["Diploma in Civil Engg.", "Diploma in Mechanical Engg.", "Diploma in ECE"],
        eligibility: "SSC (10th Class) pass, based on POLYCET rank.",
        facilities: ["Workshops", "Labs", "Hostel"],
        cutoff: "POLYCET rank based"
    }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    title: 'EAPCET 2024 Application Deadline',
    date: '2024-08-15',
    category: 'Entrance Test',
    description: 'Last day to apply for the Engineering, Agriculture, and Pharmacy Common Entrance Test.',
  },
  {
    id: 2,
    title: 'Jagananna Vidya Deevena Scheme Application',
    date: '2024-09-01',
    category: 'Scholarship',
    description: 'Application window opens for the fee reimbursement scholarship for eligible students.',
  },
  {
    id: 3,
    title: 'Degree Online Services (DOST) Phase 1 Counseling',
    date: '2024-08-20',
    category: 'Counseling',
    description: 'Phase 1 of web counseling for admission into government degree colleges.',
  },
  {
    id: 4,
    title: 'Govt. Degree College, Anantapur - Spot Admissions',
    date: '2024-09-10',
    category: 'Admission',
    description: 'Spot admissions for leftover seats in various B.Sc and B.Com programs.',
  },
  {
    id: 5,
    title: 'POLYCET 2024 Counseling',
    date: '2024-08-25',
    category: 'Counseling',
    description: 'Web-based counseling for admission into polytechnic colleges based on rank.',
  }
];

export const roadmaps: Roadmap[] = [
    {
        id: 1,
        course: "B.Tech (Computer Science)",
        careerOptions: [
            { title: "Software Developer", type: "Private Sector", avgSalary: "₹6-12 LPA" },
            { title: "Systems Analyst in Govt. Depts.", type: "Government Job", avgSalary: "₹5-9 LPA" },
            { title: "M.Sc / MCA / MBA", type: "Higher Studies", avgSalary: "N/A" },
            { title: "Tech Startup Founder", type: "Entrepreneurship", avgSalary: "Varies" },
        ]
    },
    {
        id: 2,
        course: "B.Com (General)",
        careerOptions: [
            { title: "Accountant", type: "Private Sector", avgSalary: "₹4-7 LPA" },
            { title: "Bank PO / Clerk (via IBPS)", type: "Government Job", avgSalary: "₹5-8 LPA" },
            { title: "CA / CS / CMA", type: "Higher Studies", avgSalary: "Varies" },
            { title: "Financial Consultancy", type: "Entrepreneurship", avgSalary: "Varies" },
        ]
    },
    {
        id: 3,
        course: "B.A (History, Economics, Political Science)",
        careerOptions: [
            { title: "Policy Analyst", type: "Private Sector", avgSalary: "₹5-9 LPA" },
            { title: "Civil Services (UPSC/State PSC)", type: "Government Job", avgSalary: "₹7-15 LPA" },
            { title: "MA in Economics / Public Policy", type: "Higher Studies", avgSalary: "N/A" },
            { title: "Start an NGO", type: "Entrepreneurship", avgSalary: "Varies" },
        ]
    },
    {
        id: 4,
        course: "Diploma in Mechanical Engineering",
        careerOptions: [
            { title: "Junior Engineer in Manufacturing", type: "Private Sector", avgSalary: "₹3-5 LPA" },
            { title: "Technician in Indian Railways/PSUs", type: "Government Job", avgSalary: "₹4-7 LPA" },
            { title: "B.Tech (Lateral Entry)", type: "Higher Studies", avgSalary: "N/A" },
            { title: "Repair & Maintenance Workshop", type: "Entrepreneurship", avgSalary: "Varies" },
        ]
    }
];
