import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SectionId } from '../data/qurbanData';

interface Part4QuizProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export function Part4Quiz({
  isCompleted,
  onComplete,
  onNavigate,
}: Part4QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [checkedQuestions, setCheckedQuestions] = useState<
    Record<number, boolean>
  >({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const isQuestionChecked = Boolean(checkedQuestions[currentQuestion.id]);
  const isCorrectOption = selectedOption === currentQuestion.correctIndex;

  const totalCorrect = QUIZ_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const finalScore = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (optionIdx: number) => {
    if (isQuestionChecked) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleCheckAnswer = () => {
    if (selectedOption === undefined) return;
    setCheckedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: true,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
      if (!isCompleted) {
        onComplete();
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setCheckedQuestions({});
    setShowSummary(false);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span>Bagian 04</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi PAI &amp; STEM Kelas IX</span>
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
            Kuis Hewan Qurban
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

      {!showSummary ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
              <span>
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length} · Fokus:{' '}
                <strong className="text-slate-900">{currentQuestion.topic}</strong>
              </span>
              <span className="font-mono font-semibold text-slate-900">
                {Math.round(((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${(currentIndex + 1) / QUIZ_QUESTIONS.length})`,
                }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOption === idx;
              const isRight = currentQuestion.correctIndex === idx;

              let optionStyle =
                'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800';
              if (isQuestionChecked) {
                if (isRight) {
                  optionStyle =
                    'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                } else if (isSelected && !isRight) {
                  optionStyle = 'bg-red-50 border-red-400 text-red-950';
                } else {
                  optionStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                }
              } else if (isSelected) {
                optionStyle =
                  'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={isQuestionChecked}
                  className={`w-full text-left p-4 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
                >
                  <span className="font-mono text-xs font-bold w-6 h-6 rounded-md border border-current/25 flex items-center justify-center shrink-0 mt-0.5">
                    {letter}
                  </span>
                  <span className="text-sm leading-relaxed flex-1">{opt}</span>
                  {isQuestionChecked && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isQuestionChecked && isSelected && !isRight && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Explanation */}
          {isQuestionChecked && (
            <div
              className={`rounded-xl p-4 border text-sm space-y-1.5 ${
                isCorrectOption
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <p className="font-semibold">
                {isCorrectOption ? 'Jawaban Benar' : 'Jawaban Belum Tepat'}
              </p>
              <p className="text-xs leading-relaxed text-slate-700">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Quiz Navigation Controls */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </button>

            <div className="flex items-center gap-3">
              {!isQuestionChecked ? (
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  disabled={selectedOption === undefined}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Akhir'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          {/* Score Summary Card */}
          <div className="bg-white border border-emerald-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Award className="w-4 h-4" />
                <span>Evaluasi Selesai · Bagian 04 Ditandai Selesai</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Skor Akhir Kamu:{' '}
                <span className="font-mono text-emerald-700 tabular-nums">
                  {finalScore}
                </span>
                /100
              </h2>
              <p className="text-sm text-slate-600 tabular-nums">
                Menjawab benar <strong>{totalCorrect}</strong> dari{' '}
                <strong>{QUIZ_QUESTIONS.length}</strong> soal gabungan PAI &amp; STEM.{' '}
                {finalScore >= 80
                  ? 'Sangat baik! Kamu menguasai syarat syar’i dan analisis STEM pemilihan hewan qurban.'
                  : 'Terus tingkatkan pemahaman anatomi dan perhitungan efisiensi bobot hewan qurban.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          {/* Review Pembahasan */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Ringkasan Pembahasan Soal
            </h3>
            <div className="divide-y divide-slate-100">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const userAns = selectedAnswers[q.id];
                const right = userAns === q.correctIndex;
                return (
                  <div key={q.id} className="py-4 space-y-1.5">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-semibold text-slate-900">
                        <span className="font-mono mr-1.5">{idx + 1}.</span>
                        {q.question}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          right ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {right ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-600" />
                            <span>Salah</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      <strong>Jawaban Benar:</strong> {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
