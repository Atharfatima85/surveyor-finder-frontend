# Nearest Surveyor mobile app

The Android and iPhone app. It lives in the `mobile/` folder of the frontend repository and has its own `package.json`.
It uses the same server and the same accounts as the website: people search for surveyors near a UK address and manage
their own listing. Administrators use the website.

Built with Expo SDK 58 and Expo Router, in JavaScript.

## Run it

You need Node.js 22.13 or newer and a running backend.

```bash
cd mobile
npm install
cp .env.example .env     # then set the address of the server
npm start
```

`EXPO_PUBLIC_API_URL` is the address of the server without `/api/v1`:

| Where the app runs | Address |
| --- | --- |
| Android emulator | `http://10.0.2.2:3003` |
| iPhone simulator | `http://localhost:3003` |
| A phone in the same Wi-Fi | `http://<address of your computer>:3003` |

Restart with `npx expo start --clear` after changing `.env`.

`npm run web` shows the app in a browser. It is only a preview for developers: the API does not allow other origins, so the
page and `/api` must come from the same address (use a small proxy).

## Checks

```bash
npm run lint
npm run doctor     # versions and configuration
npm run bundle     # compiles the Android and iPhone code into dist/
```

## Where things are

| Folder | What |
| --- | --- |
| `src/app` | One file per screen. `(tabs)` holds Search, My listing and Account |
| `src/components` | Parts of screens |
| `src/context/session.js` | Who is signed in |
| `src/lib/api.js` | Requests, access token (memory only), refresh token, sign-in and sign-out |
| `src/lib/storage.js` | The refresh token in the Keychain / Keystore (`storage.web.js` is for the preview) |
| `src/theme.js` | Colours, fonts and sizes |

The server accepts each refresh token once. `api.js` therefore runs one refresh at a time and stores the new token before
using it. Only a 401 from the refresh signs a person out, a missing connection does not.

## Build

Builds run on Expo's servers (EAS). Nothing has been set up there yet: `npx eas-cli login` and `npx eas-cli init` come first,
with the owner's Expo account. `init` writes the project id into `app.json`.

| Command | Result |
| --- | --- |
| `npx eas-cli build --profile development --platform android` | App for developers, loads the code from `npm start` |
| `npx eas-cli build --profile preview --platform android` | APK to install and test on a phone |
| `npx eas-cli build --profile production --platform all` | Files for Google Play and the App Store |

Preview and production use `https://nearestsurveyor.com`. The address is set once, in `eas.json` under `live-server`.
**The domain is not bought or live yet.** Until the backend and website run there, these builds cannot reach a server.

## What is left

1. Buy the domain and put the backend and website online with HTTPS.
2. Confirm the app ids in `app.json` (see `STORE.md`), then link the project to EAS.
3. Test a preview build on a real Android phone and an iPhone: keyboard, back button, code autofill, calls, large text,
   screen reader, airplane mode.
4. Store listings, screenshots and reviewer account: see `STORE.md`.
