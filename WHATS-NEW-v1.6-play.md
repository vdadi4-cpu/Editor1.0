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

---

# Update 3: Colour screen, thin sliders, colour wheel, Grand intros, beat waveform (still v1.6)

**Colour screen vs Colour.** The action-row button is now **Colour screen** (adds a plain colour background, as before). The lower tab is **Colour** (was "Color").

**Dedicated Colour editor.** Tap the lower **Colour** tab and the editor switches to a full-screen image view: the picture fills the screen, only the colour tools remain (Light, Color, Effects, Presets, B&W, Grading wheel, Mix circles, Curves), in a dark translucent panel with the picture visible behind it. **DONE** returns to the normal editor; **Original** (hold) shows the picture without your colour edits; Undo/Redo are on the top bar.
- **The layer is locked** while you are in the Colour editor: touching, dragging, pinching or double-tapping the picture cannot move, resize or switch a layer. After DONE, select the layer and resize it exactly as before.
- **Touch-to-edit colour** only works when you are in **Mix**, the target icon is on, and Mix is On. Otherwise colours change only with the controls in the panel (Mix starts with touch mode off every time).

**Thin multicolour sliders** everywhere (zoom, opacity, X/Y, size, ...), with meaningful gradients in the colour tools (Temp blue-yellow, Tint green-magenta, Mix slider follows the chosen colour and mode).

**Colour wheel.** Every colour box now opens a colour wheel with a brightness slider, hex field and recent colours.

**Grand intros (14 new templates, first tab in Templates).** Curtain Opening, Ribbon Cutting, Red Carpet Welcome, Grand Gates, Cinema Iris, Royal Blue Premiere, Welcome Balloons, Golden Gala, Emerald Launch, Inauguration Day, Premiere Night, Welcome Home, Purple Show Curtain, Birthday Curtain Reveal. They are drawn as sharp vector animation (curtains part, ribbon is cut with confetti, gates open with light, etc.) on 1080-wide backgrounds, with the title appearing as the reveal finishes. The 15 effects behind them (curtains, ribbon, gates, iris, carpet, flashes, poppers, balloons, gold frame, shine, searchlights) are also in the Effects list.

**Manual beats: accurate waveform.** The wave is now a true min/max peak display at 5 ms resolution (no flattening), so high notes and hits show at their real height. Detected hits are marked with small teal triangles, **Add beat** snaps to the nearest hit within a tiny window (switch with "Snap to hits"), zoom -/+ for pinpoint placement, a seconds grid, and a bigger tap area on beat dots. Drawing is cached and only redraws when something changes, so it no longer lags.


## Update 4

**Colour > Mix now picks exact colours.** With Mix on, touch the picture: the exact colour under your finger is picked (up to 6 picks), and dragging up/down raises or lowers it everywhere that colour appears in the image (face and hands change together). Mix off = normal sliders. Each pick can be selected or removed from the Mix panel.

**Custom mask screen.** The Done / Back bar now sits below the status/notification bar.

**Timeline header (like VN / Edits / LR).** A fixed column left of 0 s with one row per layer: eye (hide/show), speaker (mute/unmute) and the layer icon (main video, overlay, text T+, music). Texts group under the text icon (eye only), music under the music icon (speaker only), overlays under the overlay icon (each new overlay goes into the same group). Every sub-layer has its own controls; the icon adds a new item to that group.

**Playhead line** is now a thin multicolour line like the sliders. The end-markers stay yellow. Wording like "add at yellow line" now reads "current position".

**More shapes and frames.** About 22 new mask shapes and 12 new collage layouts in the Collage tab.

**Max 3 devices per login.** A 4th device shows a white screen "We observed the same login in more than 3 devices. Please reset the password." The editor is blocked; only the Menu works. Logging out on one of the devices also clears the warning. Tester accounts are exempt.

**Reset password (Menu, and "Forgot password?" on login).** A 6-digit code goes to the registered email/phone, then new password + confirm. If they differ: "Entered password is not matching. Please re-enter and submit." After saving, you must log in again. Every other device using the old password is logged out automatically and asked to log in again (checked every 40 s and when the app is opened).

**Devices counter (web version only, Menu).** Shows how many devices use Editor (Android app / web / active in 30 days). Hidden in the APK.

**Server must be redeployed on Render** (server.js in this package; env MAX_DEVICES optional, default 3). Without it the device limit and reset do nothing.


## Update 5

**Layer controls are hidden until you want them.** The timeline's left column now shows only a small eye button. Tap it to show every row's eye / speaker / layer icons; tap again to hide them. Your choice is remembered.

**Bottom tools collapse automatically.** The tool tabs (Cutout, Mask, Crop, Colour ... and their sliders) stay folded behind a slim "Edit tools" bar, so the preview and timeline get the space (about 130 px more timeline on a normal phone, and a much bigger preview on small phones). It is controlled only by you through one thin arrow line; nothing opens or closes automatically (your last choice is remembered). Desktop layout is unchanged.

**Overlay button now copies instead of moving.** On a main video it puts a copy on the overlay layer and the main video stays. On a selected overlay it puts a copy on the next free layer and the original stays. Press again to go one layer further. Delete either one with Delete; Layer up / Layer down (Overlay tab) still switch layers. "Send to main track" is unchanged.


## Update 6

- Edit tools: the strip is now just a thin arrow line (no text) in both states; no automatic collapse.
- Timeline layer icons are smaller with a clear gap, so overlay and text icons no longer merge.
- Saved music: after restoring a backup the saved list is merged with what was on the phone and any music still stored in the app but missing from the list is recovered automatically (also checked at start-up). If an old backup truly contains no music, nothing can be recovered.


## Update 7

- **Sound effects open in their own screen** (Sound effects button, and the sound-effects icon in the timeline column): search, categories, preview and "+ Add" at the current position; you can add several, then tap Done. The Music tab at the bottom is unchanged and only shows music.
- The music "+" in the timeline column now opens the Music tab (it used to open sound effects).
- Edit tools bar: when collapsed it reads "Edit tools" with an arrow; when expanded it is just the thin arrow line.


## Update 8

- **Keyframes stay independent per layer.** "Apply to all" on the Keys and Animate tabs used to be remembered and copied keyframes to every clip and overlay, which is why deleting keyframes on one layer changed the main track. It now starts off every time, switches off when you select another layer, and only reaches layers of the same kind (main to main, overlay to overlay). Copies and duplicates of a layer carry their own separate keyframes.
- **Split keeps the animation exactly.** Both halves keep their original keyframes and the cut point gets a keyframe whose curve is fitted so the motion matches the unsplit layer.
- **Batch keyframes (Keys tab).** Tap "Batch keyframes", tick the keyframes you want, tap Copy. Select any other layer (video/overlay to video/overlay, text to text), open Keys and use "Batch paste at playhead" or "Paste at start". Paste options only appear after a batch copy; normal keyframe use is unchanged. Undo works.
- **Layer rows close up.** When a whole overlay (or text / music) layer is deleted, the layers below move up and the left-column rows follow; at least one row always stays.


## Update 9

- **Masks belong to one layer only.** The cause of the main-track mask also changing the overlay was the "Apply to all" switch (it was remembered and copied the mask to every clip and overlay). It now starts OFF every time, switches itself off when you select another layer, and never reaches a different kind of layer. Each video / overlay keeps its own mask, size, rotation, feather and invert.
- **Mask handles on the picture.** With a mask shape chosen, the mask is outlined on the preview. Drag the picture to move it, drag ⟳ to rotate, ↔ (or ↕ for Mirror) to resize, the ⌄ arrows to feather, or pinch with two fingers to resize and turn. The sliders and shapes still work as before. (Custom drawn masks keep their own editor.)
- **Speed 0.25x – 100x** (video and overlay): log slider, preset chips (0.5x … 100x) and an exact number box. Above 16x the preview steps through the clip because browsers cannot play faster; export is unaffected.

## Update 10 – Chroma key rebuilt
- New keyer: keys by "how much of the key colour is in the pixel", so dark/shadowed and uneven green or blue screens are removed, while white, skin and hair are protected. Tolerance now increases smoothly; Edge softness widens the blend.
- Spill removal now removes only the key tint (green fringe) and keeps brightness, instead of greying the whole picture.
- Solid "Colour" layers can now be keyed (the layer disappears when its colour matches the key colour) – on main and overlay.
- Phones without WebGL use the same maths (CPU fallback), and Matte view works there too.
- Pick / Auto / swatches / presets / Apply-to-all behave as before.

## Update 11 – Fast speeds and Cutout selection
- Clips faster than 3x are now driven by the timeline clock: the picture steps to the exact source frame for every moment, so a 10-second clip at 10x shows all of its content in 1 second, then moves on to the next clip. The editor and the full-screen preview now run at the same pace. Same for overlays (including masked ones). Normal and slow speeds are unchanged.
- Cutout > Select object has new tools, with no more red and green dots:
  - Auto subject: finds the main subject in one tap.
  - Tap: tap the object. Add includes more, Remove takes out the colour area you tap.
  - Box: drag a box around the object and the edges snap to the real outline.
  - Paint, Wand, Lasso, Touch up and Move are still there.
- The selection is shown as a bright outline with the outside dimmed. Edges are refined at full resolution.
- Tap with the AI model (needs internet the first time) is still used when available; everything above also works offline.

## Update 12 – Fast overlays, new Cutout, overlay placement
- Fast speeds (above 3x) now work for main clips AND overlays at any speed up to 100x. The app prepares a small set of preview frames spread over the whole clip (a few seconds for a 20 s clip, "Preparing fast preview…" shows once), then plays from them, so a 20 s clip at 20x or 30x plays its entire content in 1 s or 0.7 s. Pausing and export always use the real frames.
- Cutout rebuilt. Tapping Cutout now shows only two choices:
  - Automatic: outlines the subject for you and applies it.
  - Custom: opens a full-screen editor with + / − (tap the object, add or remove parts), Brush (with size), Lasso (edges snap smoothly, with a smoothing slider), Zoom (pinch and drag only when Zoom is on), Invert, Auto, Undo and Redo. Done is at the top right, below the status bar.
  - After a cutout exists the tab offers On/Off, Invert, Custom edit, Redo automatic, Remove and Edge softness.
- New overlays now appear slightly smaller than the main frame (about 90%, centred) instead of a small preview, ready to resize and move.

## Update 13 – Cutout rework + faster speed preview
- Custom cutout: each tap affects only the area around the finger (image pieces), + adds, − removes, earlier changes are never undone; flash feedback on every tap.
- New Box tool: draw a box around the object; the object is found inside it, and all later add/remove/brush/lasso edits stay inside the box. Clear box button.
- Sensitivity and Reach sliders; Automatic and the Auto button use the person model when online, otherwise a built-in piece-based fallback.
- Smart select (online) is tried first for taps and Box; offline fallback is used otherwise.
- Speed above 3x: fast preview now builds with 4 parallel workers at lower resolution, play starts within ~3 s max and uses partial frames while the rest finish.

## Update 14
- Duplicate → "Existing layer N (at the current position)"; it lands at the yellow line like the main-track option.
- Overlay-only projects (main video sent to overlay then deleted) now play, with their overlay content.
- Speed above 3x: the preview cache is shared between duplicate layers and builds in parallel; play starts in about 1 s and fills in the rest; 4 overlays at 4x play to the end.
- Source bundle with version lock (bundle/): changed blocks must be named explicitly; feature guard checks nothing was lost.

## Update 15
- Layers tab: removed the Video / Text / Music / Motion layer buttons (Delete stays). Other tabs unchanged.
- Preview (full screen) shows only the result: no mask lines, handles or selection box.
- Lens: Focus size / X / Y now change the picture (focus is measured on the clip itself); the first use switches Aperture blur on (12) so the effect is visible.
- Speed: "0.25x – 100x" is on one line beside the Exact box.
- Stickers: 46 new animated stickers (music bars, equalizer, sound wave, rotate phone/screen, birthday cake, balloons, fireworks, beating heart, fire, bell, subscribe, LIVE, REC, arrows, clock…). Search shows animated stickers first (any emoji can be searched as an animated version) and only a few still ones. Old music/rotate stickers now move when added.

## Update 16 – Help chat (website only)
- New 💬 button (movable) on the website version; hidden in the APK. Bot menu: How can I help you? → Raise a ticket / Give feedback / Other / My tickets → describe → attach photo or video (up to 3, photos are shrunk, videos up to 12 MB) → unique ticket number like TK-261220-AB12C.
- Everything is saved in the cloud (MongoDB collections `tickets` and `ticket_files`), including the bot chat history.
- Admin (the account in ADMIN_EMAIL) sees an Admin console: filter by Open/Answered/Closed, search by ticket number, view attachments, reply, close/reopen. Users see the reply under My tickets with a red badge.
- SERVER: upload the new `server.js` AND the new `support.js` to the Render repo and redeploy. No password is stored in code; admin login is checked on the server against a password hash. Optional Render settings: ADMIN_EMAIL, ADMIN_H (sha256 of "ed:" + password).

## Update 17
- Menu → 🚩 Report → 🎫 Raise a ticket. Website: opens the help chat straight at "describe your problem". App: opens https://vdadi4-cpu.github.io/Editor1.0/ (the chat itself stays website-only).
- Website main screen: the 💬 button pulses and shows "Hi 👋 how can I help you?" (once per visit, tap or ✕ to dismiss).
- Every ticket is assigned to the "Developers" group (shown to the user and in the admin console); the admin closes it when resolved. Server: re-upload support.js.
- Privacy policy, Terms, delete-account/data pages and About now point to the website (menu → Report → Raise a ticket) instead of the email address.

## Update 18 (final v1.6)
- Pro 6-month plan now reads "Editor Pro · 180 days / ₹250" in the app and "Editor Pro - 180 days" on the Razorpay payment page (needs the new server.js on Render).
- Privacy Policy, Terms and About rewritten for the current build and Google Play requirements (data safety style sections, deletion path, DPDP rights, children, Razorpay, support tickets); Jamendo removed; contact = website → Report → Raise a ticket.
- Collapsed "Edit tools" bar shows a small animated double ^ arrow (swipe-up hint); expanded bar unchanged.
- Menu → Report now has Raise a ticket, Give feedback, My tickets, Other. Web opens the chat at that flow; APK opens the website link.
- Final regression with 3 videos + image (import, split, speed 4x/20x/100x, overlays incl. 4 overlays at 4x, mask, lens, text, animated stickers, chroma, cutout auto, legal screens, export) passed on both builds.

## Update 19
- New app/Play/watermark logo (white tile, blue split-cross mark). Android launcher icon set + 512 px Play icon in icons-v1.6.zip.
- APK only: no Move earlier/later in Trim, no layer-action block in Layers, no Tall/Short button. Web unchanged.
- Mask is now free; Beat is a Pro tab.
- Speed: preview tiles on Effects/Transition/Animate etc. only draw while visible (Effects tab opens ~20x faster).
- All built-in test accounts and hashes removed from the app, server.js and support.js. Admin console needs ADMIN_H (+ optional ADMIN_EMAIL) set on Render.
- 3-device limit re-tested: 4th device gets the "Too many devices" screen, Reset password (email code) clears all devices.
