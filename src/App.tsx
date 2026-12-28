import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { GameProvider, useGame } from './context/GameContext';
import { BottomNav } from './components/BottomNav';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { WelcomeBackScreen } from './screens/WelcomeBackScreen';
import { PreferencesScreen } from './screens/PreferencesScreen';
import { MissionScreen } from './screens/MissionScreen';
import { ActivityTimerScreen } from './screens/ActivityTimerScreen';
import { FeedbackScreen } from './screens/FeedbackScreen';
import { ClueRevealScreen } from './screens/ClueRevealScreen';
import { EvidenceBoardScreen } from './screens/EvidenceBoardScreen';
import { TheoryScreen } from './screens/TheoryScreen';
import { ChapterCompleteScreen } from './screens/ChapterCompleteScreen';
import { CaseSummaryScreen } from './screens/CaseSummaryScreen';
import { CrewScreen } from './screens/CrewScreen';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="app-shell" style={{ justifyContent: 'center', gap: 16 }}>
          <div className="mm-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className="label-uppercase">Recovery</span>
            <h1 className="heading-screen">Something went wrong</h1>
            <p className="text-supporting">{this.state.message}</p>
            <button
              className="btn-primary"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/today';
              }}
            >
              Return to Today
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppRoutes: React.FC = () => {
  const { hasVisited } = useGame();
  const location = useLocation();

  const hideNavRoutes = ['/', '/activity', '/feedback', '/clue-reveal', '/chapter-complete'];
  const showNav = !hideNavRoutes.includes(location.pathname);

  return (
    <div className="app-shell">
      <Routes>
        <Route
          path="/"
          element={hasVisited ? <Navigate to="/today" replace /> : <WelcomeScreen />}
        />
        <Route path="/today" element={<HomeScreen />} />
        <Route path="/welcome-back" element={<WelcomeBackScreen />} />
        <Route path="/preferences" element={<PreferencesScreen />} />
        <Route path="/mission" element={<MissionScreen />} />
        <Route path="/activity" element={<ActivityTimerScreen />} />
        <Route path="/feedback" element={<FeedbackScreen />} />
        <Route path="/clue-reveal" element={<ClueRevealScreen />} />
        <Route path="/evidence" element={<EvidenceBoardScreen />} />
        <Route path="/theory" element={<TheoryScreen />} />
        <Route path="/chapter-complete" element={<ChapterCompleteScreen />} />
        <Route path="/case-summary" element={<CaseSummaryScreen />} />
        <Route path="/crew" element={<CrewScreen />} />
        <Route path="*" element={<Navigate to="/today" replace />} />
      </Routes>

      {showNav && <BottomNav />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <GameProvider>
          <AppRoutes />
        </GameProvider>
      </BrowserRouter>
    </AppErrorBoundary>
  );
};

export default App;
