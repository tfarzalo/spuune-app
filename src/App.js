import React, { useState } from 'react';
import Assessment from './components/Assessment';
import IntimacyPlan from './components/IntimacyPlan';
import { generateIntimacyPlan } from './utils/planGenerator';
import './styles/App.css';

function App() {
  const [currentView, setCurrentView] = useState('assessment');
  const [intimacyPlan, setIntimacyPlan] = useState(null);

  const handleAssessmentComplete = (responses) => {
    const plan = generateIntimacyPlan(responses);
    setIntimacyPlan(plan);
    setCurrentView('plan');
  };

  const handleReset = () => {
    setIntimacyPlan(null);
    setCurrentView('assessment');
  };

  return (
    <div className="app">
      <div className="app-wrapper">
        {currentView === 'assessment' ? (
          <Assessment onComplete={handleAssessmentComplete} />
        ) : (
          <IntimacyPlan plan={intimacyPlan} onReset={handleReset} />
        )}
      </div>
      <footer className="app-footer">
        <p>Intimacy Assessment App - Enhancing Connection One Night at a Time</p>
        <p className="disclaimer">
          This application is for consenting adults in committed relationships.
          Always prioritize communication, consent, and mutual respect.
        </p>
      </footer>
    </div>
  );
}

export default App;
