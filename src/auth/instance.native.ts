import AsyncStorage from '@react-native-async-storage/async-storage';
// @ts-ignore -- exported by Firebase's React Native build but missing from its web types.
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';

import { app } from './firebase';

// Without this, people would be signed out every time they close the app.
export const auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
