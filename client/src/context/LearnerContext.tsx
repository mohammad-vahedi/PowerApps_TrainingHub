import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../utils/api';
import type { AllMastery } from '../utils/topics';
import type { TrackKey } from '../utils/curriculum';

interface LearnerProfile {
  name: string;
  startDate: string;
  currentTrack: TrackKey;
  totalSessions: number;
  totalStudyMinutes: number;
  lastSessionDate: string | null;
  lastSessionSummary: string;
  overallConfidence: number;
}

interface Stats {
  totalSessions: number;
  totalStudyMinutes: number;
  currentTrack: string;
  overallConfidence: number;
  sessionsThisWeek: number;
  studyStreak: number;
  unresolvedGaps: number;
}

interface LearnerContextType {
  profile: LearnerProfile | null;
  mastery: AllMastery | null;
  stats: Stats | null;
  readiness: Record<string, { avgConfidence: number; mastered: number; inProgress: number; notStarted: number; totalTopics: number; weakTopics: string[] }> | null;
  currentTrack: TrackKey;
  setCurrentTrack: (track: TrackKey) => void;
  refreshData: () => Promise<void>;
  loading: boolean;
}

const LearnerContext = createContext<LearnerContextType | null>(null);

export function LearnerProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [mastery, setMastery] = useState<AllMastery | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [readiness, setReadiness] = useState<LearnerContextType['readiness']>(null);
  const [currentTrack, setCurrentTrack] = useState<TrackKey>('PL-100');
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    try {
      const [p, m, s, r] = await Promise.all([
        api.getProfile(),
        api.getMastery(),
        api.getStats(),
        api.getReadiness(),
      ]);
      setProfile(p);
      setMastery(m);
      setStats(s);
      setReadiness(r);
      setCurrentTrack(p.currentTrack || 'PL-100');
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSetTrack = async (track: TrackKey) => {
    setCurrentTrack(track);
    await api.updateProfile({ currentTrack: track });
  };

  useEffect(() => { refreshData(); }, []);

  return (
    <LearnerContext.Provider value={{ profile, mastery, stats, readiness, currentTrack, setCurrentTrack: handleSetTrack, refreshData, loading }}>
      {children}
    </LearnerContext.Provider>
  );
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error('useLearner must be used within LearnerProvider');
  return ctx;
}
