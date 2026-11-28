# Onboarding

## Find your first task

Open [Barry Board](https://github.com/users/itsmariannbarry/projects/4) and read the acceptance criteria on the issue you plan to work on. Confirm the scope and expected outcome with the project team. Contributors working on research, course content or planning can start from the issue and the [roadmap](https://github.com/itsmariannbarry/TeachMe_HireMe/blob/mariann-dev/docs/ROADMAP.md).

## Run the Android starter

1. Install Git, Node.js 22.13 or later, and npm. Set up an Android emulator in Android Studio or use an Android phone with Expo Go compatible with SDK 58.
2. Clone the project and create a local branch that tracks app development.

   ```bash
   git clone https://github.com/itsmariannbarry/TeachMe_HireMe.git
   cd TeachMe_HireMe
   git switch --track origin/mariann-dev
   ```

   Use `git switch mariann-dev` if you already have that local branch.

3. Install the locked dependencies and start Expo. Press `a` to open the emulator, or scan the displayed QR code on your phone.

   ```bash
   npm ci
   npm start
   ```

   In Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

4. Open a course and complete a lesson. Reopen the app and verify that progress remains. Finish the course and check that the matching sample job shows the course requirement as met.
5. Use an installed Android build to verify launching in airplane mode without Metro. Run `npm run typecheck` and `npm run build:android` before opening an app pull request.

The starter uses bundled lessons and sample jobs and runs without backend credentials. See the [Git guide](GIT_GUIDE.md) for pull requests and the [help guide](HELP.md) for troubleshooting.
