import { getApps, initializeApp } from 'firebase/app';

// These values identify the Firebase project and are public by design.
// Access is controlled by the rules in /firebase, not by hiding them.
export const app =
  getApps()[0] ??
  initializeApp({
    apiKey: 'AIzaSyAbZpcQT1Tq9QdtBd0a_rYfVIJiJosonG0',
    authDomain: 'sidequest-b36ab.firebaseapp.com',
    projectId: 'sidequest-b36ab',
    storageBucket: 'sidequest-b36ab.appspot.com',
    messagingSenderId: '388767313636',
    appId: '1:388767313636:web:585d160a3e1da7f007c6f1',
  });
