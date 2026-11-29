import { useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Ruler,
  Stethoscope,
  Thermometer,
} from 'lucide-react';
import {
  DIAGNOSTIC_CASES,
  DiagnosticVerdict,
  IMAGES,
  SectionId,
} from '../data/qurbanData';

interface Part2HealthyCheckProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type ToolKey = 'teeth' | 'vital' | 'physical' | 'measure';

export function Part2HealthyCheck({
  isCompleted,
  onComplete,
  onNavigate,
}: Part2HealthyCheckProps) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [inspectedTools, setInspectedTools] = useState<Record<string, ToolKey[]>>({
    [DIAGNOSTIC_CASES[0].id]: ['teeth'],
  });
  const [selectedVerdicts, setSelectedVerdicts] = useState<
    Record<string, DiagnosticVerdict>
  >({});
  const [solvedCases, setSolvedCases] = useState<Record<string, boolean>>({});
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const currentCase = DIAGNOSTIC_CASES[activeCaseIndex];
  const currentTools = inspectedTools[currentCase.id] ?? [];
  const isCaseSolved = Boolean(solvedCases[currentCase.id]);
  const solvedCount = Object.values(solvedCases).filter(Boolean).length;

  const handleSelectCase = (index: number) => {
    setActiveCaseIndex(index);
    setFeedbackError(null);
  };

  const handleUseTool = (tool: ToolKey) => {
    setInspectedTools((prev) => {
      const existing = prev[currentCase.id] ?? [];
      if (existing.includes(tool)) return prev;
      return {
        ...prev,
        [currentCase.id]: [...existing, tool],
      };
    });
  };

  const handleVerifyVerdict = (verdict: DiagnosticVerdict) => {
    setSelectedVerdicts((prev) => ({
      ...prev,
      [currentCase.id]: verdict,
    }));

    if (verdict === currentCase.correctVerdict) {
      setFeedbackError(null);
      setSolvedCases((prev) => {
        const next = { ...prev, [currentCase.id]: true };
        const allSolved = DIAGNOSTIC_CASES.every((c) => next[c.id]);
        if (allSolved && !isCompleted) {
          onComplete();
        }
        return next;
      });
    } else {
      setFeedbackError(
        'Diagnosis belum tepat. Periksa kembali hasil cek gigi poel, suhu termometer, dan kondisi fisik mata/kaki sebelum menentukan status kelayakan.'
      );
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span>Bagian 02</span>
            <span aria-hidden="true">·</span>
            <span>Sains &amp; Teknologi Diagnostik Kesehatan Hewan</span>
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
            Kenali Hewan Qurban yang Sehat
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Case Selector Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {DIAGNOSTIC_CASES.map((item, idx) => {
            const isActive = idx === activeCaseIndex;
            const isDone = Boolean(solvedCases[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectCase(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{item.animalName}</span>
                {isDone && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-emerald-200' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="text-sm text-slate-600 tabular-nums px-1 shrink-0">
          Kasus Selesai:{' '}
          <strong className="font-mono text-slate-900">
            {solvedCount}/{DIAGNOSTIC_CASES.length}
          </strong>
        </div>
      </div>

      {/* Two-Zone Diagnostic Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Inspection Bench */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-4">
              <img
                src={
                  currentCase.species === 'kambing'
                    ? IMAGES.goatAnatomy
                    : IMAGES.cowAnatomy
                }
                alt={currentCase.animalName}
                referrerPolicy="no-referrer"
                className="w-20 h-16 object-contain rounded-lg border border-slate-200 bg-slate-50 shrink-0"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  {currentCase.animalName}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {currentCase.ageClaim} · Harga:{' '}
                  <span className="font-mono font-semibold text-slate-800">
                    {currentCase.priceLabel}
                  </span>
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Alat Digunakan: {currentTools.length}/4
            </span>
          </div>

          {/* 4 Instrument Buttons */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-700">
              Pilih Instrumen Pemeriksaan STEM untuk Mengumpulkan Data:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => handleUseTool('teeth')}
                className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currentTools.includes('teeth')
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Stethoscope className="w-4 h-4 text-emerald-700" />
                <span className="text-xs font-semibold">1. Cek Gigi Poel</span>
              </button>

              <button
                type="button"
                onClick={() => handleUseTool('vital')}
                className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currentTools.includes('vital')
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Thermometer className="w-4 h-4 text-sky-700" />
                <span className="text-xs font-semibold">2. Termometer</span>
              </button>

              <button
                type="button"
                onClick={() => handleUseTool('physical')}
                className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currentTools.includes('physical')
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Eye className="w-4 h-4 text-amber-700" />
                <span className="text-xs font-semibold">3. Inspeksi Fisik</span>
              </button>

              <button
                type="button"
                onClick={() => handleUseTool('measure')}
                className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currentTools.includes('measure')
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Ruler className="w-4 h-4 text-slate-700" />
                <span className="text-xs font-semibold">4. Ukur Bobot</span>
              </button>
            </div>
          </div>

          {/* Inspection Results Output */}
          <div className="space-y-4">
            {currentTools.includes('teeth') && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Hasil Pemeriksaan Gigi (Umur Biologis)
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      currentCase.teethResult.isPoel
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {currentCase.teethResult.status}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentCase.teethResult.detail}
                </p>
              </div>
            )}

            {currentTools.includes('vital') && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Hasil Tanda Vital &amp; Termometer Digital
                  </span>
                  <span className="text-xs text-slate-500">
                    {currentCase.vitalResult.normalRange}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Suhu Rektal</p>
                    <p
                      className={`font-mono text-lg font-bold tabular-nums mt-0.5 ${
                        currentCase.vitalResult.tempC > 39.8
                          ? 'text-red-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {currentCase.vitalResult.tempC.toFixed(1)} °C
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Frekuensi Napas</p>
                    <p
                      className={`font-mono text-lg font-bold tabular-nums mt-0.5 ${
                        currentCase.vitalResult.breathPerMin > 35
                          ? 'text-red-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {currentCase.vitalResult.breathPerMin} /mnt
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-700">
                  <strong>Cermin Hidung:</strong> {currentCase.vitalResult.noseCondition}
                </p>
              </div>
            )}

            {currentTools.includes('physical') && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-2.5">
                <p className="text-xs font-semibold text-slate-900">
                  Hasil Inspeksi 4 Cacat Syar’i &amp; Kondisi Fisik
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <dt className="text-xs font-medium text-slate-500">Mata</dt>
                    <dd className="text-slate-800 mt-0.5">{currentCase.physicalResult.eyes}</dd>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <dt className="text-xs font-medium text-slate-500">Telinga</dt>
                    <dd className="text-slate-800 mt-0.5">{currentCase.physicalResult.ears}</dd>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <dt className="text-xs font-medium text-slate-500">Kaki &amp; Kuku</dt>
                    <dd className="text-slate-800 mt-0.5">{currentCase.physicalResult.legs}</dd>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <dt className="text-xs font-medium text-slate-500">Tubuh &amp; Bulu (BCS)</dt>
                    <dd className="text-slate-800 mt-0.5">{currentCase.physicalResult.bodyCondition}</dd>
                  </div>
                </dl>
              </div>
            )}

            {currentTools.includes('measure') && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-2">
                <p className="text-xs font-semibold text-slate-900">
                  Hasil Pengukuran Pita Ukur (Matematika Ternak)
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Lingkar Dada</p>
                    <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                      {currentCase.measurementResult.chestGirthCm} cm
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Panjang Badan</p>
                    <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                      {currentCase.measurementResult.bodyLengthCm} cm
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-3">
                    <p className="text-xs text-slate-500">Estimasi Bobot</p>
                    <p className="font-mono text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                      {currentCase.measurementResult.estimatedWeightKg} kg
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right Zone: Diagnosis Decision Deck */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span>Keputusan Tim Pemeriksa</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Tentukan Kelayakan {currentCase.animalName}
            </h2>
            <p className="text-xs text-slate-500">
              Gunakan minimal 2–4 instrumen di sebelah kiri sebelum menyimpulkan status hewan.
            </p>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  key: 'layak',
                  label: 'Layak & Sehat untuk Qurban',
                  desc: 'Memenuhi usia (poel) dan bebas dari seluruh cacat maupun penyakit.',
                },
                {
                  key: 'belum_umur',
                  label: 'Sehat tapi Belum Cukup Umur',
                  desc: 'Kondisi fisik sehat, namun gigi belum poel (di bawah umur syar’i).',
                },
                {
                  key: 'tidak_layak',
                  label: 'Tidak Layak (Cacat / Sakit)',
                  desc: 'Mengalami cacat syar’i (buta/pincang/kurus) atau sedang sakit/demam.',
                },
              ] as const
            ).map((option) => {
              const isSelected = selectedVerdicts[currentCase.id] === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => handleVerifyVerdict(option.key)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isCaseSolved && currentCase.correctVerdict === option.key
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : isSelected
                      ? 'bg-slate-100 border-slate-400 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {option.label}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{option.desc}</p>
                </button>
              );
            })}
          </div>

          {feedbackError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-2.5 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{feedbackError}</p>
            </div>
          )}

          {isCaseSolved && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Diagnosis Tepat</span>
              </div>
              <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-slate-900">Analisis PAI:</strong>{' '}
                  {currentCase.explanationPai}
                </p>
                <p>
                  <strong className="text-slate-900">Analisis STEM:</strong>{' '}
                  {currentCase.explanationStem}
                </p>
              </div>
              {activeCaseIndex < DIAGNOSTIC_CASES.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleSelectCase(activeCaseIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Periksa Hewan Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          {isCompleted ? (
            <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Bagian 2 selesai. Semua 5 kandidat hewan telah didiagnosis.</span>
            </span>
          ) : (
            <span>
              Selesaikan diagnosis kelima kandidat hewan untuk menandai Bagian 2 selesai.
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

          {!isCompleted && solvedCount >= 2 && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Tandai Bagian 2 Selesai</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isCompleted && solvedCount >= 2) onComplete();
              onNavigate('part3');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lanjut ke Bagian 3</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
