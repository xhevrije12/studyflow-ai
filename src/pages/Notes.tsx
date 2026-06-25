import { FormEvent, useMemo, useState } from 'react';
import { FileText, Plus, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';
import { useApp } from '../context/AppContext';
import { createAISummary } from '../utils/summary';
import { formatDate } from '../utils/dates';
import { getSubjectName } from '../utils/analytics';

export const Notes = () => {
  const { state, addNote, updateNote, deleteNote } = useApp();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? '');
  const [search, setSearch] = useState('');

  const filteredNotes = useMemo(() => {
    const query = search.toLowerCase();
    return state.notes.filter((note) =>
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      note.tags.join(' ').toLowerCase().includes(query)
    );
  }, [state.notes, search]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !content.trim() || !subjectId) return;
    addNote({
      title,
      subjectId,
      content,
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean)
    });
    setTitle('');
    setContent('');
    setTags('');
  };

  return (
    <div className="page-shell">
      <PageHeader title="Notes" description="Write study notes, tag them by topic and generate short AI-like summaries." />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Note title</label>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. OSI Model summary" />
            </div>
            <div>
              <label className="label">Subject</label>
              <select className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                <option value="">Select subject</option>
                {state.subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Tags</label>
              <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="networking, exam, revision" />
            </div>
            <div>
              <label className="label">Content</label>
              <textarea className="input min-h-40" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your study note here..." />
            </div>
            <Button type="submit" className="w-full"><Plus size={18} /> Create Note</Button>
          </form>
        </Card>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes..." />
          </div>

          {filteredNotes.length === 0 ? (
            <EmptyState title="No notes found" description="Create a note or search with a different keyword." />
          ) : (
            <div className="space-y-4">
              {filteredNotes.map((note) => (
                <Card key={note.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="mb-3 flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                        <FileText size={18} />
                        <span className="text-sm font-semibold">{getSubjectName(state.subjects, note.subjectId)}</span>
                      </div>
                      <h3 className="text-xl font-black text-slate-950 dark:text-white">{note.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">Created {formatDate(note.createdAt)}</p>
                      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">{note.content}</p>
                      {note.summary && (
                        <div className="mt-4 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
                          <p className="mb-1 flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300"><Sparkles size={16} /> AI Summary</p>
                          <p className="text-sm text-slate-700 dark:text-slate-200">{note.summary}</p>
                        </div>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {note.tags.map((tag) => <span key={tag} className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">#{tag}</span>)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="rounded-xl p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30" onClick={() => updateNote(note.id, { summary: createAISummary(note.content) })}><Sparkles size={18} /></button>
                      <button className="rounded-xl p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30" onClick={() => deleteNote(note.id)}><Trash2 size={18} /></button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
