import { MENU_SECTIONS, SectionId } from '../data/qurbanData';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-slate-900">
            Anatomi Hewan Qurban
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Media Pembelajaran Interaktif (MPI) STEM · Pendidikan Agama Islam (PAI) SMP Kelas IX · Materi Hewan Qurban yang Sehat
          </p>
        </div>

        <nav aria-label="Tautan Bagian" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-emerald-700 transition-colors cursor-pointer"
          >
            Beranda
          </button>
          {MENU_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate(sec.id)}
              className="hover:text-emerald-700 transition-colors cursor-pointer"
            >
              {sec.shortTitle}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
