# TeachMe HireMe

TeachMe HireMe helps young people in South Africa learn practical skills and use them to find local paid work. Workers complete short courses. Hiring customers can then discover qualified workers in their area, agree on a price, book a job and leave a review after completion.

## Android starter

The starter includes six text lessons across ground-floor window cleaning, car washing and basic computer use. Lessons are bundled with the app. SQLite saves completions on the device, and the Jobs preview shows how finishing a course changes eligibility for a sample job. The preview uses sample locations and listings.

### Run locally

1. Install Node.js 22.13 or later and npm. Set up an Android emulator or an Android phone with a version of Expo Go that supports Expo SDK 58.
2. From the repository root, run `npm ci` and `npm start`. Press `a` for the Android emulator or scan the displayed QR code from your Android phone.
3. Run `npm run typecheck` to check TypeScript and `npm run build:android` to export the Android JavaScript bundle. The export can be used to check bundling before building an installable app.

To check offline progress, open a course, turn on airplane mode and mark a lesson complete. Restart the installed app and check that the completion still appears. Finish the second lesson and open Jobs to see the requirement change. Use an installed Android build to verify a cold start without a development server.

## Product and delivery

- [Architecture and stack decisions](docs/ARCHITECTURE.md)
- [Development roadmap and acceptance gates](docs/ROADMAP.md)
- [Barry Board backlog and timeline](https://github.com/users/itsmariannbarry/projects/4)

Develop on `mariann-dev`. Use a reviewed pull request to move the work to `main` when the team is ready.
