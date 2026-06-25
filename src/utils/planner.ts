import { Difficulty, Priority, StudyPlanItem, Subject } from '../types';
import { daysUntil } from './dates';

interface PlannerInput {
  subject: Subject;
  difficulty: Difficulty;
  examDate: string;
  availableHours: number;
  weakTopics: string[];
  preferredDays: string[];
}

const methods = [
  'Active recall + practice questions',
  'Pomodoro deep work + summary notes',
  'Past exam review + mistake log',
  'Concept map + spaced repetition',
  'Teach-back method + quick quiz'
];

const priorityFor = (difficulty: Difficulty, daysLeft: number): Priority => {
  if (daysLeft <= 7 || difficulty === 'Hard') return 'High';
  if (difficulty === 'Medium' || daysLeft <= 14) return 'Medium';
  return 'Low';
};

export const generateStudyPlan = ({
  subject,
  difficulty,
  examDate,
  availableHours,
  weakTopics,
  preferredDays
}: PlannerInput): StudyPlanItem[] => {
  const days = preferredDays.length ? preferredDays : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const daysLeft = Math.max(daysUntil(examDate), 1);
  const difficultyMultiplier = difficulty === 'Hard' ? 1.4 : difficulty === 'Medium' ? 1.15 : 1;
  const baseTime = Math.max(0.5, Number((availableHours * difficultyMultiplier).toFixed(1)));
  const topics = weakTopics.length ? weakTopics : ['Core concepts', 'Practice exercises', 'Revision notes'];

  return days.slice(0, 7).map((day, index) => {
    const isCloseExam = daysLeft <= 7;
    const topicA = topics[index % topics.length];
    const topicB = topics[(index + 1) % topics.length];
    const extraTime = isCloseExam && index < 3 ? 0.5 : 0;

    return {
      id: `plan-item-${Date.now()}-${index}`,
      day,
      subjectId: subject.id,
      topics: topicA === topicB ? [topicA] : [topicA, topicB],
      estimatedTime: Number((baseTime + extraTime).toFixed(1)),
      studyMethod: methods[index % methods.length],
      priority: priorityFor(difficulty, daysLeft)
    };
  });
};
