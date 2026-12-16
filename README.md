# Janaram (جانارام) — serverless

A Persian-language mental-wellness app for **Android**: daily mood tracking with charts and a streak, guided meditations, sleep sounds, nature sounds and stories, breathing exercises and self-assessment tests.

This branch (`develop-serverless`) has **no backend**. Everything runs on the device; the only network traffic is streaming audio and loading cover images from static file hosting (and the optional ad SDK).

## What changed compared to `develop`

| Removed (needed the janaram-next server) | Replaced with |
|---|---|
| Phone/OTP + Google login, profile, logout | nothing: the app opens after a 3-step local onboarding |
| AI chat companion, chat analysis | removed |
| Psychologist directory, booking, appointments, reviews, Zarinpal payments | removed |
| Pro plan, subscriptions (Bazaar / Myket billing) | removed, all content is free |
| Daily "exercise" plan and progress | removed (the mood card now shows today's mood + streak) |
| Push notifications, notification inbox, remote version check, OTA update server | removed (the daily reminder is a **local** notification) |
| Meditations / breathing / tests loaded from the API | bundled JSON in `content/` |
| Mood history synced to the server | stored only on the device (redux-persist, newest 30 days) |
| iOS project and config | removed, Android only |

Removed packages: `@cafebazaar/react-native-poolakey`, `iab-myket-reactnative`, `react-hook-form`, `@hookform/resolvers`, `yup`, `@react-native-community/netinfo`, `expo-device`, `moment-timezone`, `dotenv-cli`.

The committed `.env`, `.env.bazaar`, `.env.myket` and `google-services.json` were deleted and `.env*` is git-ignored. They are still in the git history: **rotate any key that was real** (for example `EXPO_PUBLIC_CHATBOT_KEY`).

## Content

All content ships inside the app (`content/`), read through `content/index.ts`:

- `content/meditations.json`: 49 items (calm, love, instrumental, nature, sleep sounds, sleep stories, suggested). Taken from the old bundled JSON files.
- `content/breathings.json` and `content/tests.json`: **empty** until you export them. Their content only existed in the MongoDB database. While they are empty, the Breathing and Tests entries are hidden from the home screen.

To fill them (and optionally refresh the whole catalogue) run the read-only export once, with your MongoDB connection string:

```bash
npm i --no-save mongodb
MONGODB_URI="mongodb+srv://..." node scripts/export-content.js
```

Test scoring runs on the device (`services/test/test-adapter.ts`) with the same rule the server used: sum the answer scores and pick the interpretation range that contains the total.

### Audio and image hosting

Audio is streamed from `AUDIO_BASE_URL` in `constants/audio.ts` (currently the existing Arvan bucket). Files are expected at `AUDIO_BASE_URL + item.file`, e.g. `/meditations/1.mp3`, `/sleep/3.mp3`, `/nature/2.mp3`, `/recommends/1.mp3`.

For free hosting without a bank card, create a public GitHub repo with those folders and point `AUDIO_BASE_URL` at its jsDelivr address: `https://cdn.jsdelivr.net/gh/<user>/<repo>@main`. Keep the files small (mono, 64–96 kbps) and under the repo size limit.

## Running

```bash
npm install
npx expo run:android        # needs a development build: native modules (expo-av, adivery, ...)
```

Release builds (single flavor, signing as before):

```bash
npm run prebuild:android
npm run build:apk           # or: npm run build:bundle
```

`npm run typecheck` runs `tsc --noEmit`. It still reports 2 errors in `components/sleep/screen/sleep/*` (an unused, unrouted copy of the sleep tab) that were already there on `develop`.

## Ads

The ad SDK (`adivery`) and `components/home/BannerAd.tsx` are kept, but, as on `develop`, nothing calls them (the calls were already commented out). Re-enable by calling `Adivery.configure(...)` in `app/_layout.tsx` and rendering `<BannerAd />`.

## Updates

The old OTA update endpoint lived on the server, so `expo-updates` is not configured. Every change ships as a new build. To bring OTA back without a server, add `expo-updates` and use EAS Update.
