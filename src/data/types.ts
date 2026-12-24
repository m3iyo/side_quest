export type User = { id: string; name: string; bio: string };

export type Quest = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  postedOn: string;
  posterId: string;
  applicantIds: string[];
  adventurerId?: string;
  status: 'open' | 'active' | 'done';
};

export type Message = { id: string; questId: string; from: string; to: string; text: string; sentAt: number };
export type Review = { id: string; questId: string; from: string; to: string; rating: number; text: string };
export type Notice = { id: string; title: string; body: string; date: string; questId: string };
