import { AppState } from '../types';

const today = new Date();
const addDays = (days: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const demoState: AppState = {
  user: {
    id: 'user-1',
    name: 'Student',
    dailyStudyGoal: 3
  },
  settings: {
    theme: 'light',
    preferredDailyGoal: 3
  },
  subjects: [
    {
      id: 'sub-1',
      name: 'Algorithms & Data Structures',
      difficulty: 'Hard',
      examDate: addDays(9),
      weeklyGoalHours: 8,
      progress: 42,
      color: '#4f46e5',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sub-2',
      name: 'Database Systems',
      difficulty: 'Medium',
      examDate: addDays(16),
      weeklyGoalHours: 5,
      progress: 67,
      color: '#0891b2',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sub-3',
      name: 'Computer Networks',
      difficulty: 'Medium',
      examDate: addDays(24),
      weeklyGoalHours: 4,
      progress: 51,
      color: '#16a34a',
      createdAt: new Date().toISOString()
    }
  ],
  tasks: [
    {
      id: 'task-1',
      title: 'Review BFS and DFS examples',
      subjectId: 'sub-1',
      priority: 'High',
      dueDate: addDays(2),
      status: 'Pending',
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-2',
      title: 'Write SQL normalization notes',
      subjectId: 'sub-2',
      priority: 'Medium',
      dueDate: addDays(4),
      status: 'Completed',
      createdAt: new Date().toISOString()
    },
    {
      id: 'task-3',
      title: 'Practice subnetting exercises',
      subjectId: 'sub-3',
      priority: 'High',
      dueDate: addDays(3),
      status: 'Pending',
      createdAt: new Date().toISOString()
    }
  ],
  notes: [
    {
      id: 'note-1',
      title: 'BFS vs DFS',
      subjectId: 'sub-1',
      content: 'BFS explores nodes level by level using a queue. DFS explores one path deeply using a stack or recursion. BFS is useful for shortest path in unweighted graphs.',
      tags: ['algorithms', 'graphs'],
      summary: 'BFS uses a queue and is useful for shortest paths. DFS explores deeply using stack or recursion.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  studyPlans: [],
  pomodoroSessions: [
    {
      id: 'pom-1',
      subjectId: 'sub-1',
      completedAt: new Date().toISOString(),
      durationMinutes: 25,
      mode: 'focus'
    }
  ]
};
