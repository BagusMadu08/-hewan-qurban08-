import { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import {
  MARKET_BUDGET_RP,
  MARKET_CANDIDATES,
  SOP_STEPS_INITIAL,
  SectionId,
  SopStepItem,
} from '../data/qurbanData';

interface Part3DesignSelectionProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function Part3DesignSelection({
  isCompleted,
  onComplete,
  onNavigate,
}: Part3DesignSelectionProps) {
  // Stage A: SOP Ordering
  const [sopList, setSopList] = useState<SopStepItem[]>(SOP_STEPS_INITIAL);
  const [sopChecked, setSopChecked] = useState(false);
  const [sopValid, setSopValid] = useState(false);

  // Stage B: Interactive STEM Weight & Cost Calculator
  const [chestGirth, setChestGirth] = useState(76);
  const [bodyLength, setBodyLength] = useState(69);
  const [offerPrice, setOfferPrice] = useState(3150000);

  // Stage C: Market Selection Challenge
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(
    null
  );
  const [marketVerified, setMarketVerified] = useState(false);
  const [marketError, setMarketError] = useState<string | null>(null);

  // Winter's formula approximation for goats/sheep: (LD^2 * PB) / 10840
  const calcLiveWeight = (chestGirth * chestGirth * bodyLength) / 10840;
  const calcMeatWeight = calcLiveWeight * 0.45;
  const calcPricePerKgMeat = offerPrice / calcMeatWeight;

  const moveSopItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sopList.length) return;
    const copy = [...sopList];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    setSopList(copy);
    setSopChecked(false);
  };

  const handleCheckSop = () => {
    const isCorrect = sopList.every((item, idx) => item.correctOrder === idx + 1);
    setSopChecked(true);
    setSopValid(isCorrect);
    if (isCorrect && marketVerified && !isCompleted) {
      onComplete();
    }
  };

  const handleAutoSortSop = () => {
    const sorted = [...sopList].sort((a, b) => a.correctOrder - b.correctOrder);
    setSopList(sorted);
    setSopChecked(true);
    setSopValid(true);
    if (marketVerified && !isCompleted) {
      onComplete();
    }
  };

  const handleVerifyCandidate = (id: string) => {
    setSelectedCandidateId(id);
    const chosen = MARKET_CANDIDATES.find((c) => c.id === id);
    if (!chosen) return;

    if (chosen.id === 'cand-2') {
      setMarketVerified(true);
      setMarketError(null);
      if (sopValid && !isCompleted) {
        onComplete();
      }
    } else {
      setMarketVerified(false);
      setMarketError(chosen.note);
    }
  };

  const chosenCandidate = MARKET_CANDIDATES.find(
    (c) => c.id === selectedCandidateId
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span>Bagian 03</span>
            <span aria-hidden="true">·</span>
            <span>Engineering Alur Seleksi &amp; Matematika Efisiensi</span>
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
            Rancang Cara Memilih Hewan yang Layak Qurban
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

      {/* Stage A & Stage B Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Stage A: SOP Engineering */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <ClipboardCheck className="w-4 h-4" />
              <span>Tahap 1 · Rekayasa Prosedur (SOP)</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Susun Urutan Pemilihan Hewan Qurban
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Urutkan 5 langkah pemeriksaan dari awal hingga akhir agar pembeli tidak tertipu harga murah tetapi mengabaikan syarat syar’i.
            </p>
          </div>

          <div className="space-y-2.5">
            {sopList.map((step, index) => {
              const isSlotRight = sopChecked && step.correctOrder === index + 1;
              return (
                <div
                  key={step.id}
                  className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                    sopChecked
                      ? isSlotRight
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-amber-50/70 border-amber-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-white border border-slate-200 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 tabular-nums">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 leading-snug">
                        {step.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveSopItem(index, -1)}
                      disabled={index === 0}
                      aria-label={`Naikkan ${step.title}`}
                      className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSopItem(index, 1)}
                      disabled={index === sopList.length - 1}
                      aria-label={`Turunkan ${step.title}`}
                      className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCheckSop}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                Periksa Urutan SOP
              </button>
              {!sopValid && (
                <button
                  type="button"
                  onClick={handleAutoSortSop}
                  className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Susun Otomatis
                </button>
              )}
            </div>

            {sopChecked && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  sopValid ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {sopValid ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Urutan SOP Tepat</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>Urutan masih tertukar (1. Anggaran → 2. Poel → 3. Fisik → 4. Bobot → 5. Pilih)</span>
                  </>
                )}
              </span>
            )}
          </div>
        </section>

        {/* Stage B: STEM Math Calculator */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
              <Calculator className="w-4 h-4" />
              <span>Tahap 2 · Kalkulator Matematika Ternak (Rumus Winter)</span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Simulasi Estimasi Bobot &amp; Harga per Kg Daging
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Geser parameter lingkar dada, panjang badan, dan harga untuk melihat mengapa ukuran tubuh memengaruhi nilai ekonomis daging.
            </p>
          </div>

          <div className="space-y-4">
            {/* Slider 1: Lingkar Dada */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="slider-ld" className="font-semibold text-slate-800">
                  Lingkar Dada (LD)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {chestGirth} cm
                </span>
              </div>
              <input
                id="slider-ld"
                type="range"
                min={55}
                max={95}
                value={chestGirth}
                onChange={(e) => setChestGirth(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            {/* Slider 2: Panjang Badan */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="slider-pb" className="font-semibold text-slate-800">
                  Panjang Badan (PB)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {bodyLength} cm
                </span>
              </div>
              <input
                id="slider-pb"
                type="range"
                min={50}
                max={85}
                value={bodyLength}
                onChange={(e) => setBodyLength(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            {/* Slider 3: Harga Penawaran */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="slider-harga" className="font-semibold text-slate-800">
                  Harga Penawaran Hewan
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatRupiah(offerPrice)}
                </span>
              </div>
              <input
                id="slider-harga"
                type="range"
                min={2000000}
                max={5000000}
                step={50000}
                value={offerPrice}
                onChange={(e) => setOfferPrice(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>
          </div>

          {/* Formula & Live Outputs */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <p className="font-mono text-xs text-slate-600">
              Rumus: Bobot Hidup = (LD² × PB) ÷ 10.840 | Karkas Daging ≈ 45% Bobot Hidup
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <p className="text-xs text-slate-500">Bobot Hidup</p>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {calcLiveWeight.toFixed(1)} kg
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <p className="text-xs text-slate-500">Estimasi Daging</p>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {calcMeatWeight.toFixed(1)} kg
                </p>
              </div>
              <div className="bg-white border border-emerald-200 rounded-lg p-3">
                <p className="text-xs text-emerald-700 font-medium">Harga/Kg Daging</p>
                <p className="font-mono text-sm sm:text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                  {formatRupiah(calcPricePerKgMeat)}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stage C: Market Case Decision */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-700">
              Tahap 3 · Studi Kasus Optimasi Pasar Qurban
            </p>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pilih 1 Hewan Terbaik dengan Anggaran Maksimal {formatRupiah(MARKET_BUDGET_RP)}
            </h2>
            <p className="text-sm text-slate-600">
              Bandingkan keempat kandidat berikut. Pilih hewan yang <strong>sah syar’i (poel &amp; sehat)</strong>, tidak melebihi anggaran, dan memiliki <strong>harga per kg daging paling murah</strong>.
            </p>
          </div>
          {marketVerified && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Pilihan Tepat Terverifikasi</span>
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Kandidat</th>
                <th className="py-3 px-4">Harga Jual</th>
                <th className="py-3 px-4">Status Syar’i &amp; Kesehatan</th>
                <th className="py-3 px-4 text-right">Bobot Hidup</th>
                <th className="py-3 px-4 text-right">Est. Daging</th>
                <th className="py-3 px-4 text-right">Harga/Kg Daging</th>
                <th className="py-3 pl-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MARKET_CANDIDATES.map((cand) => {
                const isSelected = selectedCandidateId === cand.id;
                const isRightChoice = marketVerified && cand.id === 'cand-2';
                return (
                  <tr
                    key={cand.id}
                    className={
                      isRightChoice
                        ? 'bg-emerald-50/70'
                        : isSelected
                        ? 'bg-slate-50'
                        : 'hover:bg-slate-50/60'
                    }
                  >
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-slate-900">{cand.name}</p>
                      <p className="text-xs text-slate-500">{cand.breed}</p>
                    </td>
                    <td className="py-4 px-4 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatRupiah(cand.priceRp)}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-700 max-w-xs">
                      <span
                        className={`font-semibold ${
                          cand.isHealthyAndValid
                            ? 'text-emerald-700'
                            : 'text-red-700'
                        }`}
                      >
                        {cand.isPoel ? 'Sudah Poel' : 'Belum Poel'} ·{' '}
                      </span>
                      {cand.healthStatus}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {cand.liveWeightKg.toFixed(1)} kg
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {cand.meatWeightKg.toFixed(1)} kg
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatRupiah(cand.pricePerKgMeat)}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleVerifyCandidate(cand.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          isRightChoice
                            ? 'bg-emerald-700 text-white'
                            : 'bg-slate-100 text-slate-800 hover:bg-emerald-700 hover:text-white'
                        }`}
                      >
                        {isRightChoice ? 'Dipilih ✓' : 'Pilih Hewan'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {marketError && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-900">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Analisis Belum Optimal</p>
              <p className="text-xs mt-1 leading-relaxed">{marketError}</p>
            </div>
          </div>
        )}

        {marketVerified && chosenCandidate && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5 text-sm text-slate-800">
              <p className="font-bold text-emerald-900">
                Jawaban Masalah Utama: Sehat, Sah, dan Tetap Murah Secara Nilai!
              </p>
              <p className="text-xs leading-relaxed text-slate-700">
                {chosenCandidate.note} Dibandingkan Kambing Pasar 1 yang harganya terlihat Rp 600.000 lebih rendah tetapi belum sah syar’i (belum poel), <strong>{chosenCandidate.name}</strong> justru memberikan daging bersih 74% lebih banyak dengan harga efektif hanya <strong>{formatRupiah(chosenCandidate.pricePerKgMeat)}/kg</strong>.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Action Footer */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          {isCompleted ? (
            <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Bagian 3 selesai. Siap melanjutkan ke Kuis Hewan Qurban.</span>
            </span>
          ) : (
            <span>
              Selesaikan penyusunan SOP dan pemilihan kandidat terbaik di atas untuk menandai Bagian 3 selesai.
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

          {!isCompleted && (sopValid || marketVerified) && (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Tandai Bagian 3 Selesai</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isCompleted && (sopValid || marketVerified)) onComplete();
              onNavigate('part4');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lanjut ke Bagian 4</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
