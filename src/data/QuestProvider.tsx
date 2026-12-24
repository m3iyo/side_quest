import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';

import { useAuth } from '@/auth/AuthProvider';
import { reducer, type State } from './reducer';
import { initialState, ME, sampleUsers } from './sample';
import type { Quest, User } from './types';

type NewQuest = Omit<Quest, 'id' | 'postedOn' | 'posterId' | 'applicantIds' | 'adventurerId' | 'status'>;

type Store = State & {
  me: string;
  findUser: (id: string) => User | undefined;
  findQuest: (id: string) => Quest | undefined;
  post: (quest: NewQuest, today: string) => void;
  apply: (questId: string) => void;
  accept: (questId: string, adventurerId: string) => void;
  finish: (questId: string) => void;
  review: (questId: string, to: string, rating: number, text: string) => void;
  send: (questId: string, to: string, text: string) => void;
};

const Context = createContext<Store | null>(null);

let counter = 0;
const newId = () => `${Date.now()}-${++counter}`;

export function QuestProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  const store = useMemo<Store>(() => {
    const users = [
      ...sampleUsers,
      { id: ME, name: user?.name || 'Adventurer', bio: user?.bio || 'You haven’t added a bio yet.' },
    ];
    return {
      ...state,
      me: ME,
      findUser: (id) => users.find((u) => u.id === id),
      findQuest: (id) => state.quests.find((q) => q.id === id),
      post: (quest, today) =>
        dispatch({
          type: 'post',
          quest: { ...quest, id: newId(), postedOn: today, posterId: ME, applicantIds: [], status: 'open' },
        }),
      apply: (questId) => dispatch({ type: 'apply', questId, userId: ME }),
      accept: (questId, adventurerId) => dispatch({ type: 'accept', questId, userId: ME, adventurerId }),
      finish: (questId) => dispatch({ type: 'finish', questId, userId: ME }),
      review: (questId, to, rating, text) =>
        dispatch({ type: 'review', review: { id: newId(), questId, from: ME, to, rating, text } }),
      send: (questId, to, text) =>
        dispatch({
          type: 'send',
          message: { id: newId(), questId, from: ME, to, text: text.trim(), sentAt: Date.now() },
        }),
    };
  }, [state, user]);

  return <Context.Provider value={store}>{children}</Context.Provider>;
}

export function useQuests(): Store {
  const store = useContext(Context);
  if (!store) throw new Error('useQuests must be used inside QuestProvider');
  return store;
}
