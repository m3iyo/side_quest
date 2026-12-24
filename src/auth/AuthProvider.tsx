import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { SignupForm } from '@/lib/validation';
import { app } from './firebase';
import { auth } from './instance';

/** Development only: any email and password works and Firebase is never contacted. */
export const DEMO_AUTH = __DEV__ && process.env.EXPO_PUBLIC_DEMO_AUTH === '1';

export type AuthUser = { uid: string; email: string; name: string; bio: string };

type Auth = {
  loading: boolean;
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (form: SignupForm) => Promise<void>;
  signOut: () => Promise<void>;
};

const Context = createContext<Auth | null>(null);
const db = getFirestore(app);

async function loadUser(account: FirebaseUser): Promise<AuthUser> {
  const user = { uid: account.uid, email: account.email ?? '', name: account.displayName ?? '', bio: '' };
  try {
    const data = (await getDoc(doc(db, 'users', account.uid))).data();
    return { ...user, name: user.name || data?.display_name || user.email, bio: data?.shortDescription ?? '' };
  } catch (error) {
    // The person is signed in either way, so don't lock them out over profile details.
    console.warn('Could not load profile', error);
    return { ...user, name: user.name || user.email };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(!DEMO_AUTH);
  const signingUp = useRef(false);

  useEffect(() => {
    if (DEMO_AUTH) return;
    let latest = 0;
    const stop = onAuthStateChanged(auth, async (account) => {
      // Stay on the signup screen until the profile is saved too.
      if (signingUp.current) return;
      const request = ++latest;
      const next = account ? await loadUser(account) : null;
      if (request !== latest) return;
      setUser(next);
      setLoading(false);
    });
    return () => {
      latest = -1;
      stop();
    };
  }, []);

  const value = useMemo<Auth>(
    () => ({
      loading,
      user,
      signIn: async (email, password) => {
        if (DEMO_AUTH) {
          setUser({ uid: 'demo', email: email.trim(), name: 'Gem Win Canete', bio: 'Always up for a side quest.' });
          return;
        }
        await signInWithEmailAndPassword(auth, email.trim(), password);
      },
      signUp: async (form) => {
        const email = form.email.trim();
        const name = `${form.firstName.trim()} ${form.lastName.trim()}`;
        const bio = form.bio.trim();
        if (DEMO_AUTH) {
          setUser({ uid: 'demo', email, name, bio });
          return;
        }
        signingUp.current = true;
        try {
          const { user: account } = await createUserWithEmailAndPassword(auth, email, form.password);
          try {
            await updateProfile(account, { displayName: name });
            // Field names match the documents the Flutter app created.
            await setDoc(doc(db, 'users', account.uid), {
              uid: account.uid,
              email,
              display_name: name,
              first_name: form.firstName.trim(),
              last_name: form.lastName.trim(),
              birthdate: form.birthdate,
              shortDescription: bio,
              created_time: serverTimestamp(),
            });
          } catch (error) {
            // Undo the half-made account so the same email can be used to try again.
            await deleteUser(account).catch(() => firebaseSignOut(auth));
            throw error;
          }
          setUser({ uid: account.uid, email, name, bio });
        } finally {
          signingUp.current = false;
        }
      },
      signOut: async () => {
        if (DEMO_AUTH) setUser(null);
        else await firebaseSignOut(auth);
      },
    }),
    [loading, user],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useAuth(): Auth {
  const value = useContext(Context);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'That email and password don’t match.',
  'auth/user-not-found': 'That email and password don’t match.',
  'auth/wrong-password': 'That email and password don’t match.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
  'auth/weak-password': 'Choose a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'Can’t reach SideQuest. Check your connection and try again.',
  'auth/user-disabled': 'This account has been disabled.',
};

export function authMessage(error: unknown): string {
  const known = error instanceof FirebaseError ? MESSAGES[error.code] : undefined;
  if (!known) console.warn('Unexpected auth error', error);
  return known ?? 'Something went wrong. Please try again.';
}
