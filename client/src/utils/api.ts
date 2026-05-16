const BASE = '/api';
const OLLAMA_BASE = 'http://localhost:3001/api';

async function request(path: string, options?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text);
  }
  return res.json();
}

export const api = {
  getProfile: () => request('/learner/profile'),
  updateProfile: (data: Record<string, unknown>) =>
    request('/learner/profile', { method: 'PUT', body: JSON.stringify(data) }),
  getMastery: () => request('/learner/mastery'),
  getTrackMastery: (track: string) => request(`/learner/mastery/${track}`),
  getReviewQueue: () => request('/learner/review-queue'),
  getReadiness: () => request('/progress/readiness'),
  getStats: () => request('/progress/stats'),
  getSessions: () => request('/sessions'),
  startSession: (track: string, mode: string) =>
    request('/sessions/start', { method: 'POST', body: JSON.stringify({ track, mode }) }),
  endSession: (aiSummary: string) =>
    request('/sessions/end', { method: 'POST', body: JSON.stringify({ aiSummary }) }),
  chat: async (data: {
    mode: string;
    track: string;
    topic?: string;
    topicKey?: string;
    message?: string;
    messages?: Array<{ role: string; content: string }>;
  }) => {
    let full = '';
    await api.chatStream(data, (token) => { full += token; });
    return { response: full, model: '' };
  },
  chatStream: async (
    data: {
      mode: string;
      track: string;
      topic?: string;
      topicKey?: string;
      message?: string;
      messages?: Array<{ role: string; content: string }>;
    },
    onToken: (token: string) => void,
  ): Promise<{ response: string; model: string }> => {
    const res = await fetch(`${OLLAMA_BASE}/ollama/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }
    const reader = res.body!.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let result = { response: '', model: '' };
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop()!;
      for (const line of lines) {
        const stripped = line.replace(/^data: /, '');
        if (!stripped) continue;
        try {
          const parsed = JSON.parse(stripped);
          if (parsed.token) onToken(parsed.token);
          if (parsed.done) result = { response: parsed.response, model: parsed.model };
        } catch {}
      }
    }
    return result;
  },
  evaluate: async (data: {
    track: string;
    topic: string;
    topicKey: string;
    question: string;
    answer: string;
    correctAnswer: string;
  }) => {
    const res = await fetch(`${OLLAMA_BASE}/ollama/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }
    return res.json();
  },
  completeSubtopic: (track: string, moduleKey: string, subtopicKey: string) =>
    request(`/learner/mastery/${track}/${moduleKey}/complete-subtopic`, {
      method: 'POST',
      body: JSON.stringify({ subtopicKey }),
    }),
  getFlashcards: () => request('/learner/flashcards'),
  addFlashcard: (card: { front: string; back: string; track: string; topic: string }) =>
    request('/learner/flashcards', { method: 'POST', body: JSON.stringify(card) }),
};
