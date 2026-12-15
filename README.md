# cgc-movie-renderer

Makes the video-album movies in the background with GitHub Actions, using the studio's own renderer
in a headless browser, so the studio tab doesn't have to stay open.

- **Run it by hand:** Actions → "render movies" → Run workflow. Give an order number (for example 6457)
  and a mode: `test` saves the result as `runner-test.mp4` next to the order without changing it,
  `real` saves it as the order's next movie.
- **Needs one secret:** `STUDIO_PASS` (Settings → Secrets and variables → Actions) – the studio password.
- The log never shows customer names, titles or file names.
