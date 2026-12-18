# Publishing the documentation

In GitHub Settings → Pages, select **GitHub Actions** as the source.
The Publish documentation workflow builds the static tour from the frontend's
existing template, JavaScript, styles and images, then publishes this folder.

For a local preview, run `node tools/build-pages.mjs` from the repository root
and serve `docs` using a local HTTP server. Open `/tour/` to run the interactive
demo. Generated tour files are ignored by Git; edit the frontend sources instead.

The static demo uses generated requests and never opens a telemetry connection.
Closing the tour returns to the demo dashboard; Help → Start tour restarts it.
