# Sanctum of Light — Version History

## v1.4.5 — Mobile Background Audio Fix (2026-12-22)
- Fixed music and audio continuing to play in the background on phones when switching apps or locking the screen.
- Added `pauseForBackground()` / `suspendForBackground()` across `src/game/music.ts` and `src/game/sound.ts`, wired to `visibilitychange`, `pagehide`, `pageshow`, and `freeze` lifecycle events in `src/App.tsx`, so audio pauses immediately when leaving the game and resumes cleanly upon returning.

## v1.4.4 — Published Description Update (2026-12-22)
- Updated `metadata.json`, `index.html`, and `README.md` with the full description: *"An angelic light-weaving logic puzzle game with Angel Girl Brianna in warm sunlit hues, crafted for phones and laptops. Brought to you by Angel Girl Brianna Games."*

## v1.4.3 — GitHub Pages Auto-Deploy Workflow (2026-12-22)
- Added `.github/workflows/deploy-pages.yml` so pushing to `main` or `master` automatically builds and publishes **Sanctum of Light** to GitHub Pages.

## v1.4.2 — Itch.io & GitHub Pages Readiness (2026-12-22)
- Set `base: './'` in `vite.config.ts` and converted all local image and audio asset URLs to relative paths (`./assets/...` and `./src/assets/...`) so the built `dist/` bundle loads cleanly from any subfolder on **Itch.io** or **GitHub Pages**.
- Added `README.md` with step-by-step Itch.io HTML5 zip and GitHub Pages deployment instructions.

## v1.4.1 — Victory Audio Volume Balance (2026-12-22)
- Lowered the **"AWESOME!"** victory audio clip volume from `90%` to `38%` so it blends comfortably with the golden chimes and background music.

## v1.4.0 — Victory Voice Clip, Game Menu & 10 Save Slots (2026-12-22)
- Added the uploaded **"AWESOME!"** audio clip (`/assets/aistudio/Awesome_Angel_Girl_Brianna_233dd158.flac`) to play on every puzzle win alongside the golden victory chime, plus an **AWESOME!** celebration banner in `VictoryOverlay`.
- Added a classic mobile-style **Game Menu** (`GameMenuModal.tsx`, accessible via the top-bar **Menu** button or `Esc` key) with:
  - **Resume Game**
  - **Save / Load Game** with **10 persistent save slots** (saves active level/board/endless state, moves, solved progress, stars, and timestamps, with inline overwrite/delete confirmations)
  - Quick **Sound** and **Music** toggles
  - **Credits** screen featuring `ANGEL GIRL BRIANNA GAMES ©`, `AngelGirlBrianna.com`, the uploaded Angel Girl Brianna logo, `Email Dev: AGB@AngelGirlBrianna.com`, and **Exit Credits**
  - **Exit Game** flow returning cleanly to a web-friendly `TitleScreen.tsx`
- Updated `CHANGELOG.md`.

## v1.3.0 — Angelic Video Game Soundtrack (2026-12-22)
- Added `src/game/music.ts`, a multi-track Web Audio API soundtrack engine with warm celesta leads, rolling harp arpeggios, ethereal choir/string pads, soft bass, and sanctuary echo.
- Included three looping musical themes that automatically follow your chapter (`Auto` mode) or can be chosen manually:
  - **Dawn Courtyard** (F Major / Lydian celesta & harp)
  - **Rose Glass Gallery** (D Major 6/8 crystal waltz)
  - **Sanctum of Radiance** (E♭ Major cathedral pad & bells)
- Added `src/components/MusicCard.tsx` with Play/Pause, volume slider, theme selector, `M` keyboard shortcut, and saved preferences.

## v1.2.1 — Full Character Name Update (2026-11-29)
- Updated all UI labels, headings, and page titles to consistently display **"Angel Girl Brianna"** instead of "Brianna".

## v1.2.0 — Dynamic Angel Girl Brianna Expressions (2026-11-29)
- Added `src/game/briannaSprites.ts` integrating all 6 new expressive Angel Girl Brianna poses alongside the preserved `standing` guardian sprite:
  - `waveHello`: Cheerful greeting with sparkles at puzzle start.
  - `sitting`: Calm thinking pose while arranging mirrors on the grid.
  - `hintPoint`: Kneeling and pointing at a glowing puzzle piece whenever Brianna's hint system is activated.
  - `thumbsUp`: Double thumbs-up encouragement as star lanterns or halo seals light up.
  - `jumpJoy`: Joyful victory leap upon solving a sanctuary puzzle (and 3-star celebrations).
  - `waveCalm`: Gentle welcome pose in Endless Sanctum and the Optical Handbook.
  - `standing`: Preserved classic guardian pose in Chapter archives and the expression gallery.
- Updated `BriannaPanel.tsx`, `VictoryOverlay.tsx`, `ChapterSelect.tsx`, `GuideView.tsx`, and `App.tsx` to react dynamically to moves, lit lanterns, hints, and victory stars.

## v1.1.0 — Custom Angel Girl Brianna Artwork (2026-11-29)
- Replaced initial generated portrait with the custom Angel Girl Brianna illustration (`/assets/aistudio/file_0000000010c481f5ab7e529da675e56b_d74bc9d9.png`).
- Updated `BriannaPanel` and `VictoryOverlay` framing for full-wing and halo visibility.

## v1.0.0 — Initial Release (2026-11-29)
- Built the core light-weaving logic puzzle engine (`raytracer.ts`), 18 verified handcrafted puzzles across 3 chapters (`levels.ts`), seeded Endless puzzle generator (`generator.ts`), Web Audio chimes (`sound.ts`), and responsive phone/laptop UI.
