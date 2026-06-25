export const createAISummary = (content: string) => {
  const clean = content.trim().replace(/\s+/g, ' ');
  if (!clean) return 'Add note content first so StudyFlow AI can summarize it.';
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  const summary = sentences.slice(0, 2).join(' ').trim();
  if (summary.length < 220) return summary;
  return `${summary.slice(0, 220)}...`;
};
