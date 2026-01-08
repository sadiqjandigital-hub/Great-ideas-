
import React, { useState, useCallback } from 'react';
import { AppStep, Book } from './types';
import IdeationStep from './components/IdeationStep';
import StepIndicator from './components/StepIndicator';
import { BookIcon, CoverIcon, EditIcon, FeatherIcon, PartyPopperIcon } from './components/IconComponents';
import OutlineStep from './components/OutlineStep';
import WritingStep from './components/WritingStep';
import CoverStep from './components/CoverStep';
import CompletionStep from './components/CompletionStep';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.IDEATION);
  const [book, setBook] = useState<Partial<Book>>({});
  const [error, setError] = useState<string | null>(null);

  const handleIdeationComplete = useCallback((topic: string, title: string) => {
    setBook({ topic, title });
    setStep(AppStep.OUTLINING);
    setError(null);
  }, []);

  const handleOutlineComplete = useCallback((outline: string[]) => {
    setBook(prev => ({ ...prev, outline }));
    setStep(AppStep.WRITING);
    setError(null);
  }, []);

  const handleWritingComplete = useCallback((chapters: { title: string; content: string }[]) => {
    setBook(prev => ({ ...prev, chapters }));
    setStep(AppStep.COVER_DESIGN);
    setError(null);
  }, []);
  
  const handleCoverComplete = useCallback((frontCoverUrl: string, backCoverUrl: string) => {
    setBook(prev => ({ ...prev, frontCoverUrl, backCoverUrl }));
    setStep(AppStep.COMPLETED);
    setError(null);
  }, []);
  
  const handleRestart = useCallback(() => {
      setBook({});
      setStep(AppStep.IDEATION);
      setError(null);
  }, []);


  const renderStep = () => {
    switch (step) {
      case AppStep.IDEATION:
        return <IdeationStep onComplete={handleIdeationComplete} />;
      case AppStep.OUTLINING:
        return <OutlineStep topic={book.topic!} title={book.title!} onComplete={handleOutlineComplete} />;
      case AppStep.WRITING:
        return <WritingStep title={book.title!} outline={book.outline!} onComplete={handleWritingComplete} />;
      case AppStep.COVER_DESIGN:
        return <CoverStep title={book.title!} topic={book.topic!} onComplete={handleCoverComplete} />;
      case AppStep.COMPLETED:
        return <CompletionStep book={book as Book} onRestart={handleRestart} />;
      default:
        return <div>Invalid Step</div>;
    }
  };

  const steps = [
    { name: 'Idea', icon: <FeatherIcon />, step: AppStep.IDEATION },
    { name: 'Outline', icon: <EditIcon />, step: AppStep.OUTLINING },
    { name: 'Write', icon: <BookIcon />, step: AppStep.WRITING },
    { name: 'Cover', icon: <CoverIcon />, step: AppStep.COVER_DESIGN },
    { name: 'Finish', icon: <PartyPopperIcon />, step: AppStep.COMPLETED },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
            KDP Book Writer AI
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            From a simple idea to a publish-ready book with stunning covers, all powered by AI.
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <StepIndicator steps={steps} currentStep={step} />
          <div className="mt-8 bg-slate-800/50 rounded-xl shadow-2xl shadow-slate-950/50 p-6 md:p-10 border border-slate-700 min-h-[400px]">
            {error && <div className="bg-red-500/20 text-red-300 p-4 rounded-lg mb-6">{error}</div>}
            {renderStep()}
          </div>
        </main>

        <footer className="text-center mt-12 text-slate-500">
          <p>Built with React, Tailwind CSS, and the Gemini API.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
