import type { Message, Notice, Quest, Review } from './types';

export type State = { quests: Quest[]; messages: Message[]; reviews: Review[]; notices: Notice[] };

export type Action =
  | { type: 'post'; quest: Quest }
  | { type: 'apply'; questId: string; userId: string }
  | { type: 'accept'; questId: string; userId: string; adventurerId: string }
  | { type: 'finish'; questId: string; userId: string }
  | { type: 'review'; review: Review }
  | { type: 'send'; message: Message };

const change = (state: State, id: string, allowed: (q: Quest) => boolean, patch: (q: Quest) => Partial<Quest>): State => ({
  ...state,
  quests: state.quests.map((q) => (q.id === id && allowed(q) ? { ...q, ...patch(q) } : q)),
});

/** The person on the other side of a quest, or undefined if you aren't part of it. */
export function otherParty(quest: Quest, userId: string): string | undefined {
  if (quest.posterId === userId) return quest.adventurerId;
  if (quest.adventurerId === userId) return quest.posterId;
  return undefined;
}

export function canReview(state: State, questId: string, userId: string): boolean {
  const quest = state.quests.find((q) => q.id === questId);
  return (
    quest?.status === 'done' &&
    otherParty(quest, userId) !== undefined &&
    !state.reviews.some((r) => r.questId === questId && r.from === userId)
  );
}

/** Invalid moves are ignored, so a quest can only go open -> active -> done. */
export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'post':
      return { ...state, quests: [action.quest, ...state.quests] };
    case 'apply':
      return change(
        state,
        action.questId,
        (q) => q.status === 'open' && q.posterId !== action.userId && !q.applicantIds.includes(action.userId),
        (q) => ({ applicantIds: [...q.applicantIds, action.userId] }),
      );
    case 'accept':
      return change(
        state,
        action.questId,
        (q) => q.status === 'open' && q.posterId === action.userId && q.applicantIds.includes(action.adventurerId),
        () => ({ status: 'active', adventurerId: action.adventurerId }),
      );
    case 'finish':
      return change(
        state,
        action.questId,
        (q) => q.status === 'active' && q.posterId === action.userId,
        () => ({ status: 'done' }),
      );
    case 'review':
      return canReview(state, action.review.questId, action.review.from)
        ? { ...state, reviews: [action.review, ...state.reviews] }
        : state;
    case 'send':
      return action.message.text.trim() ? { ...state, messages: [...state.messages, action.message] } : state;
  }
}

export type Conversation = { questId: string; userId: string; last: Message };

/** One row per quest and person, newest first. */
export function conversations(messages: Message[], me: string): Conversation[] {
  const byKey = new Map<string, Conversation>();
  for (const m of messages) {
    if (m.from !== me && m.to !== me) continue;
    const userId = m.from === me ? m.to : m.from;
    const key = `${m.questId}/${userId}`;
    const seen = byKey.get(key);
    if (!seen || m.sentAt >= seen.last.sentAt) byKey.set(key, { questId: m.questId, userId, last: m });
  }
  return [...byKey.values()].sort((a, b) => b.last.sentAt - a.last.sentAt);
}

export function averageRating(reviews: Review[], userId: string): number | undefined {
  const mine = reviews.filter((r) => r.to === userId);
  return mine.length ? mine.reduce((sum, r) => sum + r.rating, 0) / mine.length : undefined;
}
