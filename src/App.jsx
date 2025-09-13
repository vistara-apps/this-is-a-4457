import React, { useState } from 'react';
import AppShell from './components/AppShell';
import OnboardingFlow from './components/OnboardingFlow';
import ContentIdeaGenerator from './components/ContentIdeaGenerator';
import PerformancePrediction from './components/PerformancePrediction';
import TrendCalendar from './components/TrendCalendar';
import SentimentAnalysis from './components/SentimentAnalysis';
import { UserProvider } from './contexts/UserContext';

function App() {
  const [currentView, setCurrentView] = useState('onboarding');
  const [user, setUser] = useState(null);

  const handleOnboardingComplete = (userData) => {
    setUser(userData);
    setCurrentView('ideas');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <OnboardingFlow onComplete={handleOnboardingComplete} />;
      case 'ideas':
        return <ContentIdeaGenerator />;
      case 'performance':
        return <PerformancePrediction />;
      case 'trends':
        return <TrendCalendar />;
      case 'sentiment':
        return <SentimentAnalysis />;
      default:
        return <ContentIdeaGenerator />;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-bg">
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      </div>
    );
  }

  return (
    <UserProvider value={{ user, setUser }}>
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {renderCurrentView()}
      </AppShell>
    </UserProvider>
  );
}

export default App;