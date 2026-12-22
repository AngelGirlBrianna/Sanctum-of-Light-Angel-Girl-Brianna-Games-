# Sanctum of Light — Angel Girl Brianna Games ©

An angelic light-weaving logic puzzle game featuring **Angel Girl Brianna**, warm sunlit visuals, multi-track Web Audio music, 10 save slots, and full phone/laptop controls.

## Local Development

```bash
npm install
npm run dev
```

## Build for Itch.io (HTML5)

1. Build the self-contained web bundle (already configured with `base: './'` and relative asset paths):
   ```bash
   npm run build
   ```
2. Zip the **contents** of the `dist/` folder (so `index.html` sits at the root of the `.zip`, not inside an extra folder):
   - Windows/macOS: open `dist/`, select all files & folders, and compress to `sanctum-of-light.zip`.
   - Terminal: `cd dist && zip -r ../sanctum-of-light.zip .`
3. Upload `sanctum-of-light.zip` to Itch.io:
   - **Kind of project:** HTML
   - Check **"This file will be played in the browser"**
   - Recommended viewport: **1280 × 720** (or enable **Mobile friendly** + **Fullscreen button** + **Auto-detect size**)

## Deploy to GitHub / GitHub Pages

1. Push this repository to GitHub.
2. In your GitHub repository go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to **GitHub Actions** (or deploy the `dist/` output via Vite/Pages workflow).
   Because `vite.config.ts` uses `base: './'`, all images, music, and the victory sound work automatically at `https://<username>.github.io/<repo>/`.

## Credits

- **ANGEL GIRL BRIANNA GAMES ©**
- Website: https://AngelGirlBrianna.com
- Email Dev: AGB@AngelGirlBrianna.com
