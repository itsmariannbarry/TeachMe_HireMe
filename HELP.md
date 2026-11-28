# Help guide

## Find and fix common issues

| Problem | Try this |
| --- | --- |
| The checkout only has Markdown files | Run `git branch --show-current`. App commands belong on `mariann-dev`. The four guides belong on `context-store`. |
| `npm.ps1` is blocked in PowerShell | Run `npm.cmd ci` and `npm.cmd start` from the app repository root. |
| The Android emulator does not open | Start a virtual device in Android Studio Device Manager. Run `adb devices -l` to check that ADB sees it, then press `a` in Expo. |
| A phone cannot reach Metro | Check that the computer and phone are on the same network and that the phone has Expo Go for the SDK in `package.json`. Try the emulator to isolate network issues. |
| Metro is showing stale output | Stop the dev server and run `npm start -- --clear`. If the issue began after a dependency change, run `npm ci` and try again. |
| Progress seems to disappear | Check on the same device and app install. Complete a lesson, close and reopen the app, and confirm its status. Uninstalling the app or clearing its storage removes local progress. |
| The app fails to open with networking disabled | Test with an installed build containing the app bundle. The Expo Go development flow normally needs a connection to Metro for loading the development bundle. |
| The GitHub board or a branch is unavailable | Confirm your GitHub account can open the repository and accept any outstanding invitation. Check the remote with `git remote -v`. |

## Report a problem

Use an existing [GitHub issue](https://github.com/itsmariannbarry/TeachMe_HireMe/issues) if it covers the same behaviour. Otherwise open a new issue with the branch and commit, device or emulator model, Android version, connectivity mode, and exact steps. Include the expected result, what happened, and relevant error output. Remove credentials, personal details and payment information before attaching logs or screenshots.

For an offline learning bug, record whether the test used Expo Go or an installed build, which lesson was open, and whether progress disappeared after an app restart. For an issue about the product roadmap or eligibility, link the relevant [Barry Board item](https://github.com/users/itsmariannbarry/projects/4).
