import { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { IMAGES, MENU_SECTIONS, PartKey, SectionId } from '../data/qurbanData';

interface HomePageProps {
  completedParts: Record<PartKey, boolean>;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

export function HomePage({
  completedParts,
  onNavigate,
  onResetProgress,
}: HomePageProps) {
  const [heroAnimal, setHeroAnimal] = useState<'kambing' | 'sapi'>('kambing');
  const completedCount = Object.values(completedParts).filter(Boolean).length;
  const allCompleted = completedCount === MENU_SECTIONS.length;

  const nextUnfinished =
    MENU_SECTIONS.find((sec) => !completedParts[sec.id])?.id ?? 'part1';

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="space-y-6">
            <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span>PAI SMP Kelas IX</span>
              <span aria-hidden="true">·</span>
              <span>Media Pembelajaran Interaktif STEM</span>
              <span aria-hidden="true">·</span>
              <span>Materi Hewan Qurban</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                Anatomi Hewan Qurban
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Eksplorasi sains biologi ruminansia, pemeriksaan klinis, rekayasa seleksi, dan perhitungan matematis untuk memastikan hewan qurban memenuhi syarat syariat Islam sekaligus bernilai ekonomis.
              </p>
            </div>

            {/* Masalah Utama Beranda */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2">
              <p className="text-xs font-semibold tracking-wide text-emerald-700">
                Masalah Utama Pembelajaran
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug [text-wrap:balance]">
                “Hewan qurban yang sehat dan tidak cacat. Bisakah kita memilih hewan qurban yang sehat dan murah ?”
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ikuti 4 bagian beruntun di bawah ini untuk menyelidiki anatomi, mendeteksi penyakit, dan merancang strategi matematis pemilihan hewan qurban yang tepat.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(nextUnfinished)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai Bagian 1'
                    : allCompleted
                    ? 'Ulas Kembali dari Bagian 1'
                    : `Lanjutkan Bagian ${MENU_SECTIONS.findIndex((s) => s.id === nextUnfinished) + 1}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Progres</span>
                </button>
              )}
            </div>

            <div className="text-sm text-slate-600 tabular-nums font-medium">
              Progres: <span className="font-mono font-semibold text-slate-900">{completedCount}/4</span> Bagian Selesai
            </div>
          </div>
        </div>

        {/* Hero Visual: Anatomi Kambing & Anatomi Sapi */}
        <div className="lg:col-span-5 flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200">
          <div className="relative flex-1 min-h-[260px] bg-[#203736]">
            <img
              src={
                heroAnimal === 'kambing'
                  ? IMAGES.heroGoatAnatomy
                  : IMAGES.heroCowAnatomy
              }
              alt={
                heroAnimal === 'kambing'
                  ? 'Ilustrasi anatomi kambing qurban yang sehat meliputi struktur rangka, gigi, jantung, dan sistem pencernaan rumen'
                  : 'Ilustrasi anatomi sapi qurban yang sehat meliputi struktur rangka, gigi, jantung, paru-paru, dan sistem pencernaan rumen'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 text-white space-y-1">
              <p className="text-xs font-medium text-emerald-300">
                {heroAnimal === 'kambing'
                  ? 'Anatomi Kambing Qurban · Usia Min. 1 Tahun'
                  : 'Anatomi Sapi Qurban · Usia Min. 2 Tahun'}
              </p>
              <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                Sehat Secara Medis, Sah Secara Syariat, Tepat Secara Perhitungan
              </p>
            </div>
          </div>

          {/* Interactive Species Visual Switcher */}
          <div className="p-3 bg-slate-50 border-t border-slate-200 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setHeroAnimal('kambing')}
              className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                heroAnimal === 'kambing'
                  ? 'bg-white border-emerald-600 text-slate-900 shadow-sm'
                  : 'bg-slate-100/70 border-slate-200 text-slate-600 hover:bg-white'
              }`}
            >
              <img
                src={IMAGES.heroGoatAnatomy}
                alt="Pratinjau anatomi kambing"
                referrerPolicy="no-referrer"
                className="w-12 h-9 rounded-lg object-cover shrink-0 bg-[#203736]"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate">Anatomi Kambing</p>
                <p className="text-[11px] text-slate-500 truncate">Poel ≥ 1 thn</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setHeroAnimal('sapi')}
              className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                heroAnimal === 'sapi'
                  ? 'bg-white border-emerald-600 text-slate-900 shadow-sm'
                  : 'bg-slate-100/70 border-slate-200 text-slate-600 hover:bg-white'
              }`}
            >
              <img
                src={IMAGES.heroCowAnatomy}
                alt="Pratinjau anatomi sapi"
                referrerPolicy="no-referrer"
                className="w-12 h-9 rounded-lg object-cover shrink-0 bg-[#203736]"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate">Anatomi Sapi</p>
                <p className="text-[11px] text-slate-500 truncate">Poel ≥ 2 thn</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Menu 4 Bagian Beruntun */}
      <section aria-labelledby="menu-beruntun-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="menu-beruntun-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Menu 4 Bagian Beruntun
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pelajari setiap bagian secara berurutan dari 1 hingga 4. Bagian yang telah diselesaikan akan ditandai dengan centang.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="w-36 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${completedCount / 4})` }}
              />
            </div>
            <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
              {Math.round((completedCount / 4) * 100)}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MENU_SECTIONS.map((section) => {
            const isDone = completedParts[section.id];
            return (
              <article
                key={section.id}
                className={`flex flex-col justify-between bg-white rounded-2xl border p-6 transition-colors ${
                  isDone
                    ? 'border-emerald-300'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-slate-500 tabular-nums">
                      Bagian {section.number}
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                        <span>Belum Selesai</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                      {section.number}. {section.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {section.description}
                    </p>
                  </div>

                  <div className="pt-2 text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-medium text-slate-700">{section.paiFocus}</span>
                    <span aria-hidden="true">·</span>
                    <span>{section.stemFocus}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(section.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    <span>{isDone ? 'Buka Ulang Bagian' : `Mulai Bagian ${Number(section.number)}`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sintesis Jawaban Masalah Utama saat selesai */}
      {allCompleted && (
        <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Seluruh 4 Bagian Telah Diselesaikan</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Kesimpulan Masalah: Bisakah kita memilih hewan qurban yang sehat dan murah?
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Bisa.</strong> Melalui pendekatan STEM dan PAI, langkah pertama adalah menyaring syarat mutlak syariat (gigi sudah poel dan bebas dari 4 cacat fisik maupun penyakit), kemudian menghitung rasio harga per kilogram estimasi daging dari ukuran lingkar dada dan panjang badan agar memperoleh nilai daging paling ekonomis sesuai anggaran.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('part4')}
            className="px-4 py-2.5 text-sm font-semibold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lihat Ulang Kuis
          </button>
        </section>
      )}
    </main>
  );
}
