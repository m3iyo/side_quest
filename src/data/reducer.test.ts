import { averageRating, canReview, conversations, reducer, type State } from './reducer';
import type { Quest } from './types';

const quest: Quest = {
  id: 'q', title: 'T', description: 'D', price: 1, location: 'L', startDate: '2030-01-01', endDate: '2030-01-01',
  startTime: '10:00', endTime: '11:00', postedOn: '2029-12-01', posterId: 'poster', applicantIds: [], status: 'open',
};
const start: State = { quests: [quest], messages: [], reviews: [], notices: [] };
const apply = (s: State, userId: string) => reducer(s, { type: 'apply', questId: 'q', userId });
const accept = (s: State, userId: string, adventurerId: string) => reducer(s, { type: 'accept', questId: 'q', userId, adventurerId });
const finish = (s: State, userId: string) => reducer(s, { type: 'finish', questId: 'q', userId });

test('a quest goes from open to active to done', () => {
  const applied = apply(start, 'a');
  expect(applied.quests[0].applicantIds).toEqual(['a']);
  const active = accept(applied, 'poster', 'a');
  expect(active.quests[0]).toMatchObject({ status: 'active', adventurerId: 'a' });
  expect(finish(active, 'poster').quests[0].status).toBe('done');
});

test('posters cannot apply to their own quest and nobody applies twice', () => {
  expect(apply(start, 'poster').quests[0].applicantIds).toEqual([]);
  expect(apply(apply(start, 'a'), 'a').quests[0].applicantIds).toEqual(['a']);
});

test('only the poster can accept, and only an applicant', () => {
  const applied = apply(start, 'a');
  expect(accept(applied, 'a', 'a').quests[0].status).toBe('open');
  expect(accept(applied, 'poster', 'stranger').quests[0].status).toBe('open');
});

test('only the poster can finish, and only an active quest', () => {
  const active = accept(apply(start, 'a'), 'poster', 'a');
  expect(finish(active, 'a').quests[0].status).toBe('active');
  expect(finish(start, 'poster').quests[0].status).toBe('open');
});

test('each side can review a finished quest once', () => {
  const done = finish(accept(apply(start, 'a'), 'poster', 'a'), 'poster');
  const review = { id: 'r', questId: 'q', from: 'a', to: 'poster', rating: 4, text: '' };
  expect(canReview(start, 'q', 'poster')).toBe(false);
  expect(canReview(done, 'q', 'stranger')).toBe(false);
  const once = reducer(done, { type: 'review', review });
  expect(reducer(once, { type: 'review', review }).reviews).toHaveLength(1);
  expect(canReview(once, 'q', 'poster')).toBe(true);
  expect(averageRating(once.reviews, 'poster')).toBe(4);
  expect(averageRating(once.reviews, 'a')).toBeUndefined();
});

test('conversations are grouped by quest and person, newest first', () => {
  const m = (id: string, from: string, to: string, sentAt: number, questId = 'q') => ({ id, questId, from, to, text: id, sentAt });
  const list = conversations([m('1', 'a', 'me', 1), m('2', 'me', 'a', 2), m('3', 'b', 'me', 3), m('4', 'a', 'b', 9)], 'me');
  expect(list.map((c) => [c.userId, c.last.id])).toEqual([['b', '3'], ['a', '2']]);
});
