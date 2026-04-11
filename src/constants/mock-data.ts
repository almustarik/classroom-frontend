import { Subject } from '@/types';

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    name: 'Introduction to Programming',
    code: 'CSE101',
    description: 'Basic concepts of programming using JavaScript.',
    department: 'Computer Science',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 2,
    name: 'Data Structures',
    code: 'CSE201',
    description: 'Study of arrays, linked lists, stacks, queues, and trees.',
    department: 'Computer Science',
    createdAt: new Date('2024-02-15'),
  },
  {
    id: 3,
    name: 'Database Systems',
    code: 'CSE301',
    description: 'Introduction to relational databases and SQL.',
    department: 'Computer Science',
    createdAt: new Date('2024-03-20'),
  },
];
