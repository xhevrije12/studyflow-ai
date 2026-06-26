import { Link } from 'react-router-dom';
import {
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Timer,
  FileText,
  BarChart3,
  ClipboardList,
  FileAudio,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-slate-950/80 px-6 py-5 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-black text-white shadow-lg">
              SF
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-black tracking-tight">StudyFlow AI</h1>
              <p className="text-xs font-medium text-slate-400">
                Smart learning & AI assessment platform
              </p>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-200">
            <Sparkles size={16} />
            Platformë inteligjente për nxënës dhe profesorë
          </div>

          <h2 className="mx-auto max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Mëso më lehtë, vlerësohu më shpejt me AI
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            StudyFlow AI ndihmon nxënësit të organizojnë mësimin, ndërsa profesorëve
            u mundëson krijimin e kuizeve dhe diktimeve me AI, me rezultate automatike.
          </p>
        </div>

        {/* Two role cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Student Card */}
          <section className="group rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl transition hover:-translate-y-1 hover:bg-white/[0.09]">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-600 shadow-lg">
                <BookOpen size={32} />
              </div>
              <span className="rounded-full bg-indigo-500/15 px-4 py-2 text-sm font-bold text-indigo-200">
                Student / Nxënës
              </span>
            </div>

            <h3 className="text-3xl font-black">Për nxënësin</h3>

            <p className="mt-4 leading-7 text-slate-300">
              Nxënësi mund ta përdorë platformën nga shtëpia për të organizuar
              mësimin, detyrat, shënimet dhe kohën e fokusit pa pasur nevojë për login.
            </p>

            <div className="mt-7 space-y-4">
              <Feature icon={<Timer size={18} />} text="Përdor Pomodoro për fokus gjatë mësimit" />
              <Feature icon={<FileText size={18} />} text="Shkruan notes dhe organizon detyrat" />
              <Feature icon={<BarChart3 size={18} />} text="Sheh progresin dhe analytics personale" />
              <Feature icon={<CheckCircle2 size={18} />} text="Plotëson kuize/diktime nga linku i profesorit" />
            </div>

            <Link
              to="/dashboard"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-indigo-700"
            >
              Kyçu si Student
              <ArrowRight size={19} />
            </Link>
          </section>

          {/* Professor Card */}
          <section className="group rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl transition hover:-translate-y-1 hover:bg-white/[0.09]">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-600 shadow-lg">
                <GraduationCap size={34} />
              </div>
              <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-bold text-emerald-200">
                Profesor
              </span>
            </div>

            <h3 className="text-3xl font-black">Për profesorin</h3>

            <p className="mt-4 leading-7 text-slate-300">
              Profesori mund të krijojë kuize dhe diktime, t’i shpërndajë me link dhe
              të shohë rezultatet e nxënësve automatikisht në dashboard.
            </p>

            <div className="mt-7 space-y-4">
              <Feature icon={<ClipboardList size={18} />} text="Krijon kuize manualisht ose me AI" />
              <Feature icon={<FileAudio size={18} />} text="Krijon diktime me audio ose zë të regjistruar" />
              <Feature icon={<BarChart3 size={18} />} text="Sheh pikët, përqindjet dhe gabimet" />
              <Feature icon={<CheckCircle2 size={18} />} text="Eksporton rezultatet dhe monitoron progresin" />
            </div>

            <Link
              to="/teacher"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-emerald-700"
            >
              Kyçu si Profesor
              <ArrowRight size={19} />
            </Link>
          </section>
        </div>

        {/* Bottom note */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
          <p className="text-slate-300">
            Studenti nuk ka nevojë për login në versionin e parë. Profesori më vonë do të kyçet me Firebase për të ruajtur kuizet, diktimet dhe rezultatet.
          </p>
        </div>
      </main>
    </div>
  );
};

const Feature = ({ icon, text }: { icon: React.ReactNode; text: string }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
        {icon}
      </div>
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
};