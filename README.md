# SideQuest

Post small jobs as quests, find an adventurer to help, and leave each other reviews. One Expo (React Native + TypeScript) codebase runs on Android, iOS and the web.

The original Flutter version is on the `flutter` branch.

## Status

| Area | State |
|---|---|
| Sign up, log in, log out | Real, through Firebase Auth |
| Quests, chat, reviews, notifications | Working screens on **sample data**. Changes are lost when the app restarts. |
| ID check during sign up | Screen only. Photos are never uploaded. |

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run web       # browser
npm run android   # emulator, or scan the QR code with Expo Go
```

Sign up and log in use the live Firebase project. To work without touching it, create `.env.local` with the line below and restart. Any email and password will then work. This only applies in development.

```
EXPO_PUBLIC_DEMO_AUTH=1
```

## Check and build

```bash
npm run typecheck
npm test
npm run build:web                                  # static site in dist/
npx eas-cli build --platform android               # needs a free Expo account
```

EAS makes a Play Store bundle by default. For an installable APK, run `npx eas-cli build:configure` and set `"android": { "buildType": "apk" }` on a build profile.

## Layout

```
src/app/         Screens. File names are the routes.
src/components/  Shared UI and quest cards
src/data/        Quest rules (reducer.ts), sample data, and the provider screens use
src/auth/        Firebase setup and the signed-in user
src/lib/         Dates and form validation
firebase/        Firestore and Storage rules, Cloud Functions
```

To connect real quests, replace `src/data/sample.ts` and the actions in `src/data/QuestProvider.tsx` with Firestore. The screens only use `useQuests()`.
