# Street Drift (Phase 1)
Open in GitHub Codespaces (or any Node 22 environment):

    npm ci
    npm run dev     # open the forwarded port 5173
    npm test
    npm run build

Controls: on-screen buttons, or arrow keys and Space (handbrake).

Done: project setup, placeholder box car, straight road, arcade driving/drift model, HUD.
Not done: realistic models and shaders, smoke, shadows, traffic, missions, garage, audio, quality presets, Android build verification (Phases 2-10).

## Android build (GitHub Actions)
`.github/workflows/android-build.yml` runs on push to `main` or manually (Actions tab).
Download the APK/AAB from the run's Artifacts. The AAB is unsigned unless these repo secrets exist:
`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
Not yet included: custom icon, splash screen, immersive fullscreen.
