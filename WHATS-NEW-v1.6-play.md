# Editor v1.6 – Play Store build (about, legal, deletion)

New in the app menu (just above Log out): **Privacy policy**, **Terms & conditions**, **About us**.
About us has: app details and contact, **Delete my account**, **Delete my data**, Privacy Policy, Terms & Conditions.
The sign-up / login screen shows "By creating an account you agree to our Terms & Conditions and Privacy Policy" with links.
All legal text is inside the app, so it works offline.

## Upload to the repo (root, next to index.html)
index.html, privacy.html, terms.html, delete-account.html, delete-data.html, and .github/workflows/pages.yml (from pages.yml here).
Commit to main: the APK, AAB and web workflows run by themselves. The version code rises automatically on every build, and the package name stays com.editor_v.myapp, so Play accepts it as an update.

## Play Console URLs (after the web deploy is green)
Privacy policy: https://vdadi4-cpu.github.io/Editor1.0/privacy.html
Delete account: https://vdadi4-cpu.github.io/Editor1.0/delete-account.html
Delete data:    https://vdadi4-cpu.github.io/Editor1.0/delete-data.html
Terms:          https://vdadi4-cpu.github.io/Editor1.0/terms.html

## Cutout: Select object (new)
Cutout tab -> "Select object". Pick exactly what to keep in a photo, overlay or video frame:
- Smart brush: paint green inside the object, red on the background. It snaps to edges.
- Tap (AI): tap a person, pet or thing (needs internet once to load the model; falls back to Wand offline).
- Wand, Lasso, Touch up, zoom, undo, invert, view (highlight / cut out / mask).
The selection is saved with the project and used in export. "Auto: people" still works as before.
