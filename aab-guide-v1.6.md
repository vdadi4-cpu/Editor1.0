# Editor v1.6 – build the AAB for Google Play and attach it on GitHub

I could not build the .aab inside my workspace: it has no Android SDK and no internet for Gradle. Your repo already contains the workflow that builds and signs it on GitHub's servers, so the steps below make GitHub build it and attach it for you.

## 1. Put v1.6 in the repo
Upload these files from `editor-v1.6.zip` to the repo root (Add file → Upload files → drag them, replace when asked), then Commit:
`index.html`, `server.js`, `setup.js`, `package.json` (and `setup-guide-v1.6.md` if you like).
Also replace `mongo-api/server.js` with the same `server.js`. This starts the normal APK build and the web deploy by itself. `setup.js` now sets the app version name to **1.6**; the version code goes up automatically on every build, which Google Play needs.

## 2. Make sure the upload-key secret exists (one time)
Repo → Settings → Secrets and variables → Actions → New repository secret → name `UPLOAD_KEY_PASSWORD`, value: any password of 12+ characters (write it down). The first build creates your upload key and saves it in a GitHub release called `upload-key`. **Never delete that release**, and keep the same password. If you built an AAB before, the secret and key already exist; do not change them.

## 3. Build the AAB
Repo → **Actions** tab → left side **Build Play Store AAB** → **Run workflow** (branch main) → green **Run workflow**. Wait about 8 to 12 minutes until it shows a green tick. If it shows a red ✗, open it and send me the red line.

## 4. Where the AAB is (this is the "attach to GitHub" part)
The workflow attaches it automatically in two places:
- Repo home → right side **Releases** → **Editor (latest AAB for Google Play)** (tag `latest-aab`) → under **Assets** click **editor.aab** to download.
- Or Actions → the finished run → **Artifacts** → `editor-aab` (a zip with `editor.aab` inside).

If you ever want to attach a file by hand (for example a copy you built elsewhere): Releases → **Draft a new release** → choose a tag such as `v1.6` → drag the `.aab` file into the **Attach binaries** box → **Publish release**.

## 5. Upload to Google Play
Play Console → your app → **Testing → Internal testing** (or Production) → **Create new release** → upload `editor.aab` → release name `1.6` → notes → Save → Review → Roll out. On the first upload accept Play App Signing. Your app id is `com.editor.app`.

## Things that matter for this release
- **Payments inside the Android app now go only through the Razorpay payment page** (opens in the browser; Pro unlocks when you come back, or tap "I already paid"). The web version keeps UPI, card, net banking and wallet choices.
- Music web search and language chips are hidden (kept in the code behind `MUSIC_SEARCH_ON`) for Razorpay's review.
- Razorpay keys must be the live pair in Render, and your website address must be approved in the Razorpay dashboard for live payments.
