import { dayOffset } from '@/lib/dates';
import type { State } from './reducer';
import type { Quest, User } from './types';

// Placeholder content carried over from the Flutter design. Replace this file
// with Firestore queries when the backend for quests exists.

/** The signed-in person's id inside the sample data. */
export const ME = 'me';

export const sampleUsers: User[] = [
  { id: 'jed', name: 'Jed Andrew', bio: 'Weekend gardener with a big backyard and never enough hands.' },
  { id: 'maria', name: 'Maria Gracias', bio: 'Patient, punctual and happy outdoors. I bring my own tools.' },
  { id: 'john', name: 'John Paul Sapasap', bio: 'Student who enjoys tutoring, errands and fixing small things.' },
  { id: 'mikaela', name: 'Mikaela Mars', bio: 'Event helper and plant lover.' },
];

const base = {
  location: 'Molo, Iloilo City',
  startTime: '10:00',
  endTime: '13:00',
  applicantIds: [] as string[],
};
const gardening =
  "Are you passionate about nurturing nature's beauty? We're looking for a dedicated gardener to join us, trim the hedges and get the flower beds ready for the season.";

const quests: Quest[] = [
  { ...base, id: 'garden-week', title: 'Gardening', description: gardening, price: 3000, startDate: dayOffset(3), endDate: dayOffset(4), postedOn: dayOffset(-1), posterId: 'mikaela', status: 'open' },
  { ...base, id: 'garden-jed', title: 'Backyard Cleanup', description: 'Rake leaves, bag the cuttings and carry them to the gate. Gloves and snacks provided.', price: 1500, startDate: dayOffset(5), endDate: dayOffset(5), postedOn: dayOffset(0), posterId: 'jed', status: 'open' },
  { ...base, id: 'my-garden', title: 'Hedge Trimming', description: 'Two hedges along the driveway need a trim. A ladder is on site.', price: 3000, startDate: dayOffset(6), endDate: dayOffset(7), postedOn: dayOffset(-2), posterId: ME, applicantIds: ['maria', 'john'], status: 'open' },
  { ...base, id: 'my-paint', title: 'Fence Painting', description: 'Sand and repaint a short wooden fence. Paint is already bought.', price: 2500, startDate: dayOffset(1), endDate: dayOffset(2), postedOn: dayOffset(-4), posterId: ME, applicantIds: ['mikaela'], adventurerId: 'mikaela', status: 'active' },
  { ...base, id: 'work-move', title: 'Moving Help', description: 'Help carry boxes and a small sofa to a second-floor apartment.', price: 2000, startDate: dayOffset(0), endDate: dayOffset(0), postedOn: dayOffset(-5), posterId: 'jed', applicantIds: [ME], adventurerId: ME, status: 'active' },
  { ...base, id: 'done-tutor', title: 'Tutoring', description: 'Three hours of algebra review before final exams.', price: 3000, startDate: dayOffset(-20), endDate: dayOffset(-19), postedOn: dayOffset(-25), posterId: 'john', applicantIds: [ME], adventurerId: ME, status: 'done' },
];

const hoursAgo = (h: number) => Date.now() - h * 3_600_000;

export const initialState = (): State => ({
  quests,
  messages: [
    { id: 'm1', questId: 'my-garden', from: 'maria', to: ME, text: 'Hi! Is the ladder tall enough for the back hedge?', sentAt: hoursAgo(5) },
    { id: 'm2', questId: 'work-move', from: 'jed', to: ME, text: 'See you at 10. Parking is on the left side.', sentAt: hoursAgo(26) },
    { id: 'm3', questId: 'work-move', from: ME, to: 'jed', text: 'Got it, thank you!', sentAt: hoursAgo(25) },
    { id: 'm4', questId: 'done-tutor', from: 'john', to: ME, text: 'Thank you so much!', sentAt: hoursAgo(450) },
  ],
  reviews: [
    { id: 'r1', questId: 'done-tutor', from: 'john', to: ME, rating: 5, text: 'Working with them is fun and they are reliable. I would love to work with them again!' },
    { id: 'r2', questId: 'past-1', from: 'jed', to: 'maria', rating: 4, text: 'Careful work and right on time.' },
    { id: 'r3', questId: 'past-2', from: 'maria', to: 'jed', rating: 5, text: 'Clear instructions and good company.' },
  ],
  notices: [
    { id: 'n1', title: 'You got a new quest!', body: 'Quest Master Jed picked you for Moving Help.', date: dayOffset(-3), questId: 'work-move' },
    { id: 'n2', title: 'You finished the quest!', body: 'Tutoring is complete. Leave John a review.', date: dayOffset(-19), questId: 'done-tutor' },
  ],
});
