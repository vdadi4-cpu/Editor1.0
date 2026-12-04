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

---

# Update: layer picking, autosave, custom mask, new looks, tutorial (still v1.6)

**1. Layer selection fixed.** A selected layer (main or overlay) now keeps the selection when you press or drag inside its highlighted box, even if other layers share that area. Hit-testing uses the real (scaled and rotated) layer box. To switch between stacked layers: tap outside the selected layer on another overlay, double-tap to cycle through every layer under your finger, or tap the layer in the timeline. Tested with 5 overlays + main on the same spot.

**2. One watermark only.** The app draws a single "Editor" watermark (main video). Overlay photos/videos that already contain a baked-in Editor watermark (exported earlier, bottom/top corner or centre) are detected on import and that strip is trimmed away. Undo with Crop if you ever want it back.

**3. Tabs.** The lower tab is now **Add overlay**. The action-row **Overlay** button is unchanged.

**4. Same size to overlay.** Sending a main-track photo/video to an overlay keeps its size and position on screen (fit and fill mode, with or without keyframes). Resize afterwards if you want.

**5. Autosave.** Every project gets a random unique id as soon as it has content and is written to My Projects while you edit (after every change, every few seconds, when the app is hidden/closed, on errors, and when you tap Export). Crashes, force-closes and exported-but-unsaved edits now show up in Projects.

**Custom shape mask.** Mask tab -> Custom. Draw any shape with the brush (brush/eraser, size, Fill inside, undo, clear). Size, Feather, Move, Rotate and Invert all work with it, on videos, photos and overlays, and it is saved/exported with the project. "Apply to all" copies it too.

**Filters and effects.** 29 new filter looks (Golden hour, Teal & orange, Y2K, Cyber neon, Matcha, Polaroid, Neo noir ...) at the top of the Filter tab, and 24 new animated effects (Y2K glow, Soft glow, 35mm grain, CRT, Light leak, Dust, Bokeh, Lens flare, Sparkle, Rain, Prism, Slice glitch, Halftone, Confetti, Floating hearts, Fireflies, ...). Old ones are all still there.

**Beat tab.** Every transition (not only 7), every image effect and every filter can be used. Pick one effect/filter for all beat clips, "Cycle all" or "Random", and use "Apply effect + filter to the clips now" on an existing timeline.

**Tutorial video.** Menu -> Tutorial video (about 45 s, basic editing only). After the first login a "Watch a quick tutorial?" prompt offers **Yes, play it** / **Skip** (asked once per account). While it plays there is an **Exit video** button, pause/play and a progress bar. The video is inside index.html, so no extra file needs to be uploaded.

---

# Update 2: music-only projects and manual beats (still v1.6)

**Music plays on its own.** Import music with no photo or video: Play now works, the playhead moves, the project length follows the music and "Start a new project" no longer covers the screen. Nothing changes when clips are present.

**Music-only export.** Export works with only music: black frame, "Edited with Editor" in the middle plus the normal corner watermark, with the music as the sound. Autosave also covers music-only projects.

**Beat tab -> Add beats manually (new).** The automatic tools (Detect beats, Tap tempo, x2, /2, Auto edit) are unchanged. The new button opens a Beats screen: waveform with a fixed playhead line, play/pause, **Add beat** (works while the music plays or paused), **Delete** (removes the beat under the line), Generate beats (automatic start you can edit), Clear all. Drag the wave to move; tap a dot to jump to it.
- **Add photos / videos on beats:** pick media and the timeline is cut exactly on your beats (first photo until your first beat, then one change per beat).
- **Save sound:** stores the music with your beats under Menu -> Saved music. "Use in project" brings the beats back.
