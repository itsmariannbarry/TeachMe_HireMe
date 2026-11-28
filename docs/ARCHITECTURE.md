# Recommended technology stack

| Area | Recommendation | Reason |
| --- | --- | --- |
| Mobile | Expo SDK 58, React Native, TypeScript and EAS Build when distribution starts | One codebase supports an Android-first release and later iOS testing. |
| Offline data | Expo SQLite and app-owned media downloads | Course metadata, transcripts and progress can stay available on-device. Sync pending progress when the connection returns. Show download sizes and support Wi-Fi-only downloading. |
| Backend | Supabase Auth, managed PostgreSQL with row-level security, Storage and server-side functions | A relational model fits course versions, completions, bookings and transactions. Keep private profile fields and marketplace writes behind appropriate access rules. |
| Discovery | Start with suburb or service area. Add PostGIS for radius search when the pilot needs it. | Coarse location limits unnecessary sharing, and PostGIS supports indexed proximity queries when demand justifies them. |
| Content | Original short clips, captions and text steps. Store licensed assets in managed object storage. | Users can choose text to save data. Creator agreements should cover playback, hosting, territory and offline redistribution before files are made available. Use YouTube links or approved embeds for online playback under the applicable terms. |
| Messaging | Optional, consent-based WhatsApp handoff for early pilots. Evaluate the WhatsApp Business Platform when automated notifications become necessary. | Store the accepted quote, job state and user actions in TeachMe HireMe so both parties can use the job flow without WhatsApp. |
| Payments | Compare Paystack and Peach Payments for South African marketplace onboarding, funding and post-completion payouts. Integrate the approved provider server-side. | The pilot needs a supported way for a customer to fund a job and for a payout to start only after completion is approved. A standard settlement schedule or split at payment time does not establish that capability. |

## Marketplace flow

1. A worker completes an assessed version of a course. The backend records that completion when online and uses it to authorise marketplace eligibility.
2. A customer filters by service and area, then requests a quote from a worker. They agree on scope, an appointment and a price in rand. Contact sharing is opt-in and precise job details are limited to the booking participants.
3. The customer funds the job through the approved provider. On completion, the customer can confirm the work or open a dispute. The job and payment each keep their own status and history.
4. The backend initiates a payout after approved completion, subject to the provider's terms and dispute handling. Signed provider webhooks and idempotent server operations drive a reconciliation record. Participants can leave a verified review after a completed job.

Before accepting real payments, obtain written provider approval for this funds flow and have the applicable South African obligations reviewed. Confirm who manages worker verification, cancellations, refunds, unacknowledged completion, chargebacks and support. Store amounts as integer cents and payment references from the provider.

The Android starter implements only the first on-device learning slice. Live accounts, verified qualifications, downloads, bookings, messaging, reviews and payments are roadmap work.

## References

- [Expo SDK 58](https://expo.dev/sdk/58) and [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Supabase with Expo React Native](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native) and [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [PostGIS proximity queries](https://postgis.net/docs/ST_DWithin.html)
- [YouTube developer policies](https://developers.google.com/youtube/terms/developer-policies/) and [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/)
- [Paystack manual payouts](https://support.paystack.com/en/articles/2131074) and [Peach Payments South African payout terms](https://www.peachpayments.com/wp-content/uploads/2025/06/PayOuts-1.pdf)
