import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import {
  ANATOMY_DATA,
  AnimalType,
  IMAGES,
  SectionId,
} from '../data/qurbanData';

interface Part1AnatomyProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export function Part1Anatomy({
  isCompleted,
  onComplete,
  onNavigate,
}: Part1AnatomyProps) {
  const [animal, setAnimal] = useState<AnimalType>('kambing');
  const hotspots = ANATOMY_DATA[animal];
  const [selectedId, setSelectedId] = useState<string>(hotspots[0].id);
  const [visitedKeys, setVisitedKeys] = useState<Record<string, boolean>>({
    'kambing:mata': true,
  });

  const activeHotspot =
    hotspots.find((h) => h.id === selectedId) ?? hotspots[0];

  const visitedCountForAnimal = hotspots.filter(
    (h) => visitedKeys[`${animal}:${h.id}`]
  ).length;

  const handleAnimalChange = (nextAnimal: AnimalType) => {
    setAnimal(nextAnimal);
    const firstId = ANATOMY_DATA[nextAnimal][0].id;
    setSelectedId(firstId);
    setVisitedKeys((prev) => ({
      ...prev,
      [`${nextAnimal}:${firstId}`]: true,
    }));
  };

  const handleSelectHotspot = (id: string) => {
    setSelectedId(id);
    const key = `${animal}:${id}`;
    setVisitedKeys((prev) => {
      const next = { ...prev, [key]: true };
      const allAnimalVisited = ANATOMY_DATA[animal].every(
        (item) => next[`${animal}:${item.id}`]
      );
      if (allAnimalVisited && !isCompleted) {
        onComplete();
      }
      return next;
    });
  };

  const animalImage =
    animal === 'kambing' ? IMAGES.goatAnatomy : IMAGES.cowAnatomy;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span>Bagian 01</span>
            <span aria-hidden="true">·</span>
            <span>Sains Biologi &amp; Syarat Fisik PAI</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Selesai</span>
                </span>
              </>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Anatomi Hewan Qurban
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">
            Pilih Spesies:
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => handleAnimalChange('kambing')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                animal === 'kambing'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kambing / Domba
            </button>
            <button
              type="button"
              onClick={() => handleAnimalChange('sapi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                animal === 'sapi'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sapi / Kerbau
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600 tabular-nums">
          <span>
            Titik Anatomi Diperiksa:{' '}
            <strong className="font-mono text-slate-900">
              {visitedCountForAnimal}/{hotspots.length}
            </strong>
          </span>
          {visitedCountForAnimal === hotspots.length && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Lengkap</span>
            </span>
          )}
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Anatomical Stage */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Diagram Interaktif {animal === 'kambing' ? 'Kambing Etawa' : 'Sapi Bali'}
            </h2>
            <span className="text-xs text-slate-500">
              Klik titik bernomor untuk inspeksi
            </span>
          </div>

          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={animalImage}
              alt={`Diagram anatomi ${animal === 'kambing' ? 'kambing' : 'sapi'} qurban`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />

            {hotspots.map((spot, idx) => {
              const isSelected = spot.id === activeHotspot.id;
              const isVisited = Boolean(visitedKeys[`${animal}:${spot.id}`]);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectHotspot(spot.id)}
                  aria-label={`Periksa ${spot.name}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    isSelected
                      ? 'bg-emerald-700 text-white scale-110 ring-4 ring-emerald-200 z-20'
                      : isVisited
                      ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-600 hover:scale-105 z-10'
                      : 'bg-white text-slate-900 border-2 border-slate-700 hover:scale-105 shadow-sm z-10'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Organ Quick Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {hotspots.map((spot, idx) => {
              const isSelected = spot.id === activeHotspot.id;
              const isVisited = Boolean(visitedKeys[`${animal}:${spot.id}`]);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectHotspot(spot.id)}
                  className={`flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono mr-1">{idx + 1}.</span>
                    {spot.name.split(' (')[0]}
                  </span>
                  {isVisited && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Zone: Concept & Anatomical Detail Deck */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Detail Bagian Tubuh · {animal === 'kambing' ? 'Kambing/Domba' : 'Sapi/Kerbau'}
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 mt-1">
                {activeHotspot.name}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
              <Eye className="w-3.5 h-3.5" />
              <span>Diamati</span>
            </span>
          </div>

          {/* Aspek PAI */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Aspek PAI (Syarat Sah Qurban)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeHotspot.paiRule}
            </p>
          </div>

          {/* Aspek STEM */}
          <div className="space-y-1.5 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
              <Microscope className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Aspek STEM (Sains Biologi &amp; Fisiologi)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeHotspot.stemScience}
            </p>
          </div>

          {/* Ciri Sehat vs Tidak Sehat */}
          <div className="grid grid-cols-1 gap-3 pt-3 border-t border-slate-100">
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Indikator Sehat &amp; Layak</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {activeHotspot.healthySign}
              </p>
            </div>

            <div className="bg-red-50/70 border border-red-200 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-red-800">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Tanda Cacat / Sakit</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {activeHotspot.unhealthySign}
              </p>
            </div>
          </div>

          {/* Visual Gigi Poel Comparison when Gigi selected */}
          {activeHotspot.showTeethCompare && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-800">
                Visualisasi Perbandingan Gigi Susu vs Gigi Poel
              </p>
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={IMAGES.teethPoel}
                  alt="Perbandingan gigi susu kecil (kiri) dan gigi permanen poel (kanan)"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-contain bg-white"
                />
                <div className="grid grid-cols-2 text-center text-xs border-t border-slate-200 bg-slate-50 py-2 px-3 gap-2">
                  <span className="text-amber-800 font-medium">
                    Kiri: Gigi Susu (Belum Poel)
                  </span>
                  <span className="text-emerald-800 font-semibold">
                    Kanan: Gigi Poel (Cukup Umur)
                  </span>
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Action Footer */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          {isCompleted ? (
            <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Bagian 1 selesai. Kamu dapat melanjutkan ke Bagian 2.</span>
            </span>
          ) : (
            <span>
              Periksa seluruh 8 titik anatomi atau klik tombol Selesai setelah mempelajari materi.
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>

          {!isCompleted && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Tandai Bagian 1 Selesai</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isCompleted) onComplete();
              onNavigate('part2');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lanjut ke Bagian 2</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
