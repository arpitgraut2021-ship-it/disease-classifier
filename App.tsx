
import React, { useState, useEffect } from 'react';
import { AppState, User, ClassificationResult } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import ResultDisplay from './components/ResultDisplay';
import History from './components/History';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeState, setActiveState] = useState<AppState>(AppState.LOGIN);
  const [lastResult, setLastResult] = useState<ClassificationResult | null>(null);
  const [scanHistory, setScanHistory] = useState<ClassificationResult[]>([]);

  useEffect(() => {
    // Persistent auth check
    const storedUser = localStorage.getItem('derm_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setActiveState(AppState.DASHBOARD);
      
      const storedHistory = localStorage.getItem(`derm_history_${JSON.parse(storedUser).id}`);
      if (storedHistory) {
        setScanHistory(JSON.parse(storedHistory));
      }
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('derm_user', JSON.stringify(user));
    setActiveState(AppState.DASHBOARD);
    
    const storedHistory = localStorage.getItem(`derm_history_${user.id}`);
    if (storedHistory) {
      setScanHistory(JSON.parse(storedHistory));
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('derm_user');
    setActiveState(AppState.LOGIN);
  };

  const handleNewScan = (result: ClassificationResult) => {
    const updatedHistory = [result, ...scanHistory];
    setScanHistory(updatedHistory);
    setLastResult(result);
    if (currentUser) {
      localStorage.setItem(`derm_history_${currentUser.id}`, JSON.stringify(updatedHistory));
    }
    setActiveState(AppState.RESULT);
  };

  const renderContent = () => {
    switch (activeState) {
      case AppState.LOGIN:
        return <Login onLogin={handleLogin} />;
      case AppState.DASHBOARD:
        return <Dashboard onStartScan={() => setActiveState(AppState.SCANNING)} onShowHistory={() => setActiveState(AppState.HISTORY)} user={currentUser!} />;
      case AppState.SCANNING:
        return <Scanner onCancel={() => setActiveState(AppState.DASHBOARD)} onComplete={handleNewScan} />;
      case AppState.RESULT:
        return <ResultDisplay result={lastResult!} onBack={() => setActiveState(AppState.DASHBOARD)} />;
      case AppState.HISTORY:
        return <History history={scanHistory} onBack={() => setActiveState(AppState.DASHBOARD)} />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {currentUser && activeState !== AppState.LOGIN && (
        <Navbar 
          user={currentUser} 
          onLogout={handleLogout} 
          onGoHome={() => setActiveState(AppState.DASHBOARD)}
        />
      )}
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
