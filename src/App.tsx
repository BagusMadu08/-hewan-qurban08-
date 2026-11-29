import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { Part1Anatomy } from './components/Part1Anatomy';
import { Part2HealthyCheck } from './components/Part2HealthyCheck';
import { Part3DesignSelection } from './components/Part3DesignSelection';
import { Part4Quiz } from './components/Part4Quiz';
import { PartKey, SectionId } from './data/qurbanData';

const STORAGE_KEY = 'mpi-anatomi-qurban-progress-v1';

const INITIAL_PROGRESS: Record<PartKey, boolean> = {
  part1: false,
  part2: false,
  part3: false,
  part4: false,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [completedParts, setCompletedParts] = useState<Record<PartKey, boolean>>(
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          return { ...INITIAL_PROGRESS, ...JSON.parse(saved) };
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
      return INITIAL_PROGRESS;
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedParts));
    } catch {
      // Ignore storage errors
    }
  }, [completedParts]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markPartCompleted = (part: PartKey) => {
    setCompletedParts((prev) => ({ ...prev, [part]: true }));
  };

  const handleResetProgress = () => {
    setCompletedParts(INITIAL_PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeSection={activeSection}
        completedParts={completedParts}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {activeSection === 'home' && (
          <HomePage
            completedParts={completedParts}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'part1' && (
          <Part1Anatomy
            isCompleted={completedParts.part1}
            onComplete={() => markPartCompleted('part1')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'part2' && (
          <Part2HealthyCheck
            isCompleted={completedParts.part2}
            onComplete={() => markPartCompleted('part2')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'part3' && (
          <Part3DesignSelection
            isCompleted={completedParts.part3}
            onComplete={() => markPartCompleted('part3')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'part4' && (
          <Part4Quiz
            isCompleted={completedParts.part4}
            onComplete={() => markPartCompleted('part4')}
            onNavigate={handleNavigate}
          />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
