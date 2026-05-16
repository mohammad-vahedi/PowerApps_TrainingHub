import { useState } from 'react';
import { LearnerProvider } from './context/LearnerContext';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import Learn from './components/Learn/Learn';
import Quiz from './components/Quiz/Quiz';
import Scenario from './components/Scenario/Scenario';
import CodeChallenge from './components/CodeChallenge/CodeChallenge';
import Consultant from './components/Consultant/Consultant';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <LearnerProvider>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="ml-64 flex-1">
          {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
          {currentPage === 'learn' && <Learn />}
          {currentPage === 'quiz' && <Quiz />}
          {currentPage === 'scenario' && <Scenario />}
          {currentPage === 'code-challenge' && <CodeChallenge />}
          {currentPage === 'consultant' && <Consultant />}
        </main>
      </div>
    </LearnerProvider>
  );
}
