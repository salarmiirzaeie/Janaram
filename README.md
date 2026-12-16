# Janaram (جانارام)

A Persian-language mental-wellness app for Android and iOS: daily mood tracking with charts, guided meditations and breathing exercises, and sleep sounds.

Built with **React Native 0.79, Expo 53, TypeScript**.

> **This is the `serverless` branch.** The app has no backend of its own: no login, no API calls, no accounts. Features that needed the [janaram-next](https://github.com/salarmiirzaeie/janaram-next) server were removed (see below). Everything that remains runs on the device.

## Features

- **Mood tracking**: nine moods with an optional note per day, a 30-day history kept on the device, and weekly and monthly charts (bar, line, pie).
- **Meditation and breathing library**: explore, search, and a full-screen audio player that keeps playing in the background (`expo-av`).
- **Sleep mode**: a dark, low-stimulation theme together with a dedicated sleep-sounds tab.
- **Daily mood reminder** as a local notification (`expo-notifications`), no push server involved.
- **Persian UX**: right-to-left layout, Jalali calendar (`date-fns-jalali`, `moment-jalaali`), Persian digits.
- **Over-the-air updates** via `expo-updates` (hosted by EAS, not by us).

### Removed compared to `main` (they need a server)

| Removed | Why |
|---|---|
| Phone/OTP and Google login, logout | needs an auth backend and an SMS provider; the app now opens straight to the home screen |
| AI chat companion and chat history | the AI provider was called from the backend |
| Subscriptions (Cafe Bazaar billing) and plans | plan status lived on the server and only controlled the chat limit |
| Notification inbox, "new meditations" notification toggle | needs server-sent pushes |

Removed dependencies: `@cafebazaar/react-native-poolakey`, `react-native-otp-verify`, `openai`, `@huggingface/inference`, `axios`, `react-hook-form`, `@hookform/resolvers`, `yup`.

### What still touches the network

Meditation audio is streamed from an object-storage bucket (Arvan S3) and some cover images are loaded from external URLs. These are static files, not an application server, but the library is not available offline. Bundling the audio into the app would make it fully offline at the cost of a much larger download.

## Architecture

```
app/                     Expo Router screens (file-based routing)
  (tabs)/                home, explore, sleep, reports, setting
  start.tsx, player.tsx
components/              feature components and the Gluestack UI primitives (components/ui)
redux/                   Redux Toolkit store, slices (mood, settings, sleep, initialize)
context/                 audio player context
database/                bundled JSON catalogues of meditations and sleep sounds
utils/                   mood chart data builders, Persian digit helpers
```

State is held in Redux Toolkit and persisted with `redux-persist` and AsyncStorage. Styling uses NativeWind (Tailwind) and Gluestack UI; animations use Reanimated.

## Getting started

```bash
npm install
npx expo start           # then press a (Android) or i (iOS), or scan the QR code
```

No `.env` file or API URL is needed. If you build for iOS, run `npx pod-install` (or `npx expo prebuild`) once so the committed `ios/Podfile.lock` drops the removed `react-native-otp-verify` pod.

## Scripts

| Command | What it does |
|---|---|
| `npm start` | start the Expo dev server |
| `npm run android` / `npm run ios` | run on a device or emulator |
| `npm test` | unit tests (Jest and jest-expo) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | `expo lint` |

## Tests

`npm test` covers the Redux slices (mood history rules, settings, sleep mode, onboarding) and the mood chart builders and Persian utilities. CI runs them on every push and pull request.

## Build and release

Builds use [EAS](https://docs.expo.dev/build/introduction/) (`eas.json` defines `development`, `preview` and `production` profiles with matching update channels).
