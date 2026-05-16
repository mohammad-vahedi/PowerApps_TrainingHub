import { useLearner } from '../../context/LearnerContext';
import { CURRICULUM } from '../../utils/curriculum';
import type { TrackKey } from '../../utils/curriculum';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '~' },
  { id: 'learn', label: 'Learn', icon: '>' },
  { id: 'quiz', label: 'Quiz', icon: '?' },
  { id: 'scenario', label: 'Scenarios', icon: '#' },
  { id: 'code-challenge', label: 'Code Challenge', icon: '{' },
  { id: 'consultant', label: 'Consultant Sim', icon: '@' },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { currentTrack, setCurrentTrack, stats } = useLearner();

  return (
    <div className="w-64 bg-slate-800 text-white flex flex-col h-screen fixed left-0 top-0">
      <div className="p-5 border-b border-slate-700">
        <h1 className="text-lg font-bold tracking-tight">Power Platform</h1>
        <p className="text-slate-400 text-sm">Training Hub</p>
      </div>

      <div className="p-4 border-b border-slate-700">
        <label className="text-xs text-slate-400 uppercase tracking-wider">Cert Track</label>
        <select
          value={currentTrack}
          onChange={e => setCurrentTrack(e.target.value as TrackKey)}
          className="w-full mt-1 bg-slate-700 text-white rounded px-3 py-2 text-sm border-none outline-none cursor-pointer"
        >
          {Object.entries(CURRICULUM).map(([key, val]) => (
            <option key={key} value={key}>{key} — {val.label}</option>
          ))}
        </select>
      </div>

      <nav className="flex-1 p-3">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg mb-1 text-sm transition-colors flex items-center gap-3 ${
              currentPage === item.id
                ? 'bg-purple-600 text-white'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <span className="font-mono text-base w-5 text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {stats && (
        <div className="p-4 border-t border-slate-700 text-xs text-slate-400">
          <div className="flex justify-between mb-1">
            <span>Sessions</span>
            <span className="text-white">{stats.totalSessions}</span>
          </div>
          <div className="flex justify-between mb-1">
            <span>Study time</span>
            <span className="text-white">{stats.totalStudyMinutes}m</span>
          </div>
          <div className="flex justify-between">
            <span>Streak</span>
            <span className="text-white">{stats.studyStreak} day(s)</span>
          </div>
        </div>
      )}
    </div>
  );
}
