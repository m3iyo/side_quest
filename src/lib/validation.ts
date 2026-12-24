import { ageOn, dayOffset, isBefore, isDate, isTime } from './dates';

export type Errors<T> = Partial<Record<keyof T, string>>;
export const hasErrors = (errors: object) => Object.values(errors).some(Boolean);

export const MIN_AGE = 16;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const required = (value: string, message: string) => (value.trim() ? undefined : message);
export const checkEmail = (value: string) =>
  EMAIL.test(value.trim()) ? undefined : 'Enter a valid email address';

export type SignupForm = {
  firstName: string;
  lastName: string;
  birthdate: string;
  bio: string;
  email: string;
  password: string;
};

export function checkSignupStep(step: number, form: SignupForm, now = new Date()): Errors<SignupForm> {
  if (step === 0) {
    return {
      firstName: required(form.firstName, 'Enter your first name'),
      lastName: required(form.lastName, 'Enter your last name'),
    };
  }
  if (step === 1) {
    let birthdate: string | undefined;
    if (!isDate(form.birthdate) || form.birthdate > dayOffset(0, now)) {
      birthdate = 'Enter your birthday as YYYY-MM-DD';
    } else if (ageOn(form.birthdate, now) < MIN_AGE) {
      birthdate = `You need to be at least ${MIN_AGE} to use SideQuest`;
    }
    return { birthdate };
  }
  if (step === 2) {
    return {
      email: checkEmail(form.email),
      password: form.password.length >= 8 ? undefined : 'Use at least 8 characters',
    };
  }
  return {};
}

export type QuestForm = {
  title: string;
  description: string;
  price: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
};

export function checkQuest(form: QuestForm, now = new Date()): Errors<QuestForm> {
  const price = form.price.trim();
  const errors: Errors<QuestForm> = {
    title: required(form.title, 'Give your quest a name'),
    description: required(form.description, 'Describe what needs doing'),
    price: /^\d+(\.\d{1,2})?$/.test(price) && Number(price) > 0 ? undefined : 'Enter an amount, like 1500',
    location: required(form.location, 'Say where the quest is'),
    startTime: isTime(form.startTime) ? undefined : 'Use HH:MM, like 10:00',
    endTime: isTime(form.endTime) ? undefined : 'Use HH:MM, like 13:00',
  };
  if (!isDate(form.date)) errors.date = 'Use YYYY-MM-DD';
  else if (form.date < dayOffset(0, now)) errors.date = 'Pick today or a later date';
  if (!errors.startTime && !errors.endTime && !isBefore(form.startTime, form.endTime)) {
    errors.endTime = 'Must be after the start time';
  }
  return errors;
}
