import { useLearner } from '../../context/LearnerContext';
import { api } from '../../utils/api';
import { CURRICULUM } from '../../utils/curriculum';
import type { TrackKey } from '../../utils/curriculum';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { profile, mastery, readiness, stats, currentTrack } = useLearner();

  if (!profile || !mastery || !readiness || !stats) {
    return <div className="p-8 text-slate-500">Loading...</div>;
  }

  const trackReadiness = readiness[currentTrack];
  const trackModules = mastery[currentTrack] || {};
  const curriculum = CURRICULUM[currentTrack as TrackKey];

  const daysSinceLast = profile.lastSessionDate
    ? Math.floor((Date.now() - new Date(profile.lastSessionDate).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  let greeting = 'Welcome! Ready to start your Power Platform journey?';
  if (daysSinceLast !== null) {
    if (daysSinceLast < 1) greeting = "Great to see you back today! Let's keep the momentum going.";
    else if (daysSinceLast <= 3) greeting = `Welcome back! It's been ${daysSinceLast} day(s). Let's pick up where we left off.`;
    else if (daysSinceLast <= 7) greeting = `It's been ${daysSinceLast} days — a quick review will get you back on track.`;
    else greeting = `It's been ${daysSinceLast} days. No worries — let's warm up and rebuild momentum!`;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          {profile.name ? `Hey ${profile.name}!` : 'Hey there!'}
        </h1>
        <p className="text-slate-500">{greeting}</p>
      </div>

      {!profile.name && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 mb-8">
          <p className="text-purple-800 text-sm mb-3">What should I call you?</p>
          <form
            onSubmit={async e => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const name = (form.elements.namedItem('name') as HTMLInputElement).value;
              if (name) {
                await api.updateProfile({ name });
                window.location.reload();
              }
            }}
            className="flex gap-2"
          >
            <input name="name" type="text" placeholder="Your name" className="flex-1 px-3 py-2 border border-purple-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-purple-400" />
            <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700">Save</button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Cert Readiness" value={`${trackReadiness?.avgConfidence || 0}%`} sub={currentTrack} color="purple" />
        <StatCard label="Modules Done" value={`${trackReadiness?.mastered || 0}/${trackReadiness?.totalTopics || 0}`} sub="completed" color="green" />
        <StatCard label="Study Time" value={`${stats.totalStudyMinutes}m`} sub={`${stats.totalSessions} sessions`} color="blue" />
        <StatCard label="Gaps to Fix" value={String(stats.unresolvedGaps)} sub="review items" color="amber" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {Object.entries(CURRICULUM).map(([key, val]) => {
          const r = readiness[key];
          return (
            <div key={key} className={`rounded-xl p-5 border cursor-pointer hover:shadow-md transition ${currentTrack === key ? 'border-purple-400 bg-purple-50' : 'border-slate-200 bg-white'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-sm">{key}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${val.color} text-white`}>{r?.avgConfidence || 0}%</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">{val.label}</p>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className={`h-2 rounded-full ${val.color}`} style={{ width: `${r?.avgConfidence || 0}%` }} />
              </div>
              <p className="text-xs text-slate-400 mt-2">{r?.mastered || 0} mastered, {r?.inProgress || 0} in progress</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Modules — {currentTrack}</h2>
        <div className="space-y-2">
          {curriculum?.modules.map((mod) => {
            const modData = trackModules[mod.key];
            const completed = (modData?.completedSubtopics || []).length;
            const total = modData?.totalSubtopics || 0;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

            return (
              <div key={mod.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    pct === 100 ? 'bg-green-500 text-white'
                      : pct > 0 ? 'bg-amber-500 text-white'
                        : 'bg-slate-200 text-slate-500'
                  }`}>
                    {mod.number}
                  </span>
                  <span className="text-sm text-slate-700">{mod.title}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-400">{completed}/{total}</span>
                  <div className="w-20 bg-slate-200 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${pct === 100 ? 'bg-green-500' : 'bg-purple-500'}`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-medium w-10 text-right">{modData?.confidence || 0}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <ActionCard title="Learn" desc="Study modules step by step" onClick={() => onNavigate('learn')} />
        <ActionCard title="Quiz" desc="Test your knowledge" onClick={() => onNavigate('quiz')} />
        <ActionCard title="Scenario" desc="Solve business problems" onClick={() => onNavigate('scenario')} />
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  const colorMap: Record<string, string> = {
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
  };
  return (
    <div className={`rounded-xl p-4 border ${colorMap[color]}`}>
      <p className="text-xs opacity-70 mb-1">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs opacity-60">{sub}</p>
    </div>
  );
}

function ActionCard({ title, desc, onClick }: { title: string; desc: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="bg-white border border-slate-200 rounded-xl p-5 text-left hover:shadow-md hover:border-purple-300 transition">
      <h3 className="font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500">{desc}</p>
    </button>
  );
}

