import { ageOn, dayOffset, formatDate, formatTimeRange, isDate, isTime } from './dates';
import { checkQuest, checkSignupStep, hasErrors, type QuestForm, type SignupForm } from './validation';

const now = new Date(2026, 5, 15);
const person: SignupForm = { firstName: 'A', lastName: 'B', birthdate: '2000-01-01', bio: '', email: 'a@b.co', password: 'longenough' };
const quest: QuestForm = { title: 'T', description: 'D', price: '1500', location: 'L', date: '2026-06-15', startTime: '10:00', endTime: '13:00' };

test('dates and times must be real', () => {
  expect(isDate('2026-02-29')).toBe(false);
  expect(isDate('2028-02-29')).toBe(true);
  expect(isDate('6/15/2026')).toBe(false);
  expect(isTime('24:00')).toBe(false);
  expect(isTime('09:30')).toBe(true);
});

test('dates and times read naturally', () => {
  expect(formatDate('2026-05-30')).toBe('May 30, 2026');
  expect(formatTimeRange('10:00', '13:30')).toBe('10am - 1:30pm (3.5 hours)');
  expect(formatTimeRange('00:00', '01:00')).toBe('12am - 1am (1 hour)');
  expect(dayOffset(20, now)).toBe('2026-07-05');
});

test('people turn 16 on their birthday, not before', () => {
  expect(ageOn('2010-06-15', now)).toBe(16);
  expect(checkSignupStep(1, { ...person, birthdate: '2010-06-15' }, now).birthdate).toBeUndefined();
  expect(checkSignupStep(1, { ...person, birthdate: '2010-06-16' }, now).birthdate).toMatch(/at least 16/);
  expect(checkSignupStep(1, { ...person, birthdate: '2030-01-01' }, now).birthdate).toBeDefined();
});

test('each signup step checks its own fields', () => {
  const blank: SignupForm = { firstName: ' ', lastName: '', birthdate: '', bio: '', email: 'nope', password: 'short' };
  for (const step of [0, 1, 2]) {
    expect(hasErrors(checkSignupStep(step, blank, now))).toBe(true);
    expect(hasErrors(checkSignupStep(step, person, now))).toBe(false);
  }
});

test('quests need a price, a future date and a sensible time range', () => {
  expect(hasErrors(checkQuest(quest, now))).toBe(false);
  expect(checkQuest({ ...quest, price: '0' }, now).price).toBeDefined();
  expect(checkQuest({ ...quest, price: '1,500' }, now).price).toBeDefined();
  expect(checkQuest({ ...quest, date: '2026-06-14' }, now).date).toBeDefined();
  expect(checkQuest({ ...quest, endTime: '09:00' }, now).endTime).toBeDefined();
});
