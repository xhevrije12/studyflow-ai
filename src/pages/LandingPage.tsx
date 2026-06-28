import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import {
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Timer,
  FileText,
  BarChart3,
  ClipboardList,
  FileAudio,
  ArrowRight,
} from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-slate-950/80 px-6 py-6 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-black tracking-tight text-white md:text-5xl">
              StudyFlow AI
            </h1>
            <p className="mt-2 text-sm font-semibold text-slate-400 md:text-base">
              Smart learning & AI assessment platform
            </p>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="mx-auto max-w-[1600px] px-8 py-10">
        <div className="mb-10 text-center">
          <h2 className="mx-auto max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Mëso më lehtë, vlerësohu më shpejt me AI
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg font-semibold leading-8 text-slate-300 md:text-xl">
            Platformë inteligjente për nxënës dhe profesorë
          </p>
        </div>

        {/* Two role cards */}
        <div className="grid gap-10 md:grid-cols-2">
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

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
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

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Feature icon={<ClipboardList size={18} />} text="Krijon kuize manualisht ose me AI" />
              <Feature icon={<FileAudio size={18} />} text="Krijon diktime me audio ose zë të regjistruar" />
              <Feature icon={<BarChart3 size={18} />} text="Sheh pikët, përqindjet dhe gabimet" />
              <Feature icon={<CheckCircle2 size={18} />} text="Eksporton rezultatet dhe monitoron progresin" />
            </div>

            <Link
              to="/teacher-login"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-emerald-700"
            >
              Kyçu si Profesor
              <ArrowRight size={19} />
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
};

const Feature = ({ icon, text }: { icon: ReactNode; text: string }) => {
  return (
    <div className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
        {icon}
      </div>

      <span className="whitespace-nowrap text-[13px] font-semibold leading-5">
        {text}
      </span>
    </div>
  );
};