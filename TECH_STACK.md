# Tech stack guide

## Android starter on `mariann-dev`

| Component | Role |
| --- | --- |
| Expo SDK 58, React Native 0.88 and TypeScript | Android-first app with a shared codebase for later iOS work. `App.tsx` contains the learning and jobs preview screens. |
| Bundled catalogue | `src/catalogue.ts` defines the sample courses, text lessons, and matching job listings. The app can read these without connectivity. |
| Expo SQLite | `src/progress.ts` opens the progress table, reads saved completions, and writes each course and lesson pair once. |
| npm and the lockfile | `npm ci` installs the recorded dependency versions. `npm run typecheck` checks source types and `npm run build:android` exports the Android bundle. |

Check [`package.json`](https://github.com/itsmariannbarry/TeachMe_HireMe/blob/mariann-dev/package.json) for the current versions and scripts. [Expo SDK 58](https://expo.dev/sdk/58) · [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)

## Planned pilot stack

- **Accounts and marketplace data.** Use Supabase Auth, PostgreSQL with row-level security, Storage, and server-side functions. Keep verified course completion and booking transitions on the server. Start with suburb or service-area matching, then evaluate PostGIS once distance search is necessary. [Supabase with Expo](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native) · [PostGIS proximity queries](https://postgis.net/docs/ST_DWithin.html)
- **Low-data learning.** Offer short captions and text, show download sizes, support Wi-Fi-only media downloads, and retry offline progress sync without creating duplicate completions. Use original media or obtain the rights needed for hosting and offline delivery. [YouTube developer policies](https://developers.google.com/youtube/terms/developer-policies/)
- **Bookings and messaging.** Keep accepted quotes, booking status, and participant actions in the app. Evaluate optional, consent-based WhatsApp handoff for the pilot and the Business Platform if automated messaging becomes necessary. [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/)
- **Payments.** Evaluate Paystack and Peach Payments for a supported South African funds flow. Get provider approval and review the applicable obligations before accepting real payments. Record job and payment states separately, reconcile provider events, and initiate payout after approved completion. [Paystack manual payouts](https://support.paystack.com/en/articles/2131074) · [Peach Payments payout terms](https://www.peachpayments.com/wp-content/uploads/2025/06/PayOuts-1.pdf)

The current starter stores progress on the device. The [architecture notes](https://github.com/itsmariannbarry/TeachMe_HireMe/blob/mariann-dev/docs/ARCHITECTURE.md) describe how the proposed backend would verify eligibility for real jobs.
