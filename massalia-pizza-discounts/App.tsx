import React, { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import SuccessPage from './components/SuccessPage';

type ViewState = 'landing' | 'success';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');

  const handleSuccess = useCallback(() => {
    setView('success');
  }, []);

  const handleReset = useCallback(() => {
    setView('landing');
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-4">
      {view === 'landing' ? (
        <LandingPage onSuccess={handleSuccess} />
      ) : (
        <SuccessPage onReset={handleReset} />
      )}
    </div>
  );
}