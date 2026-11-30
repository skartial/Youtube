# Studio — animated Shorts pipeline (Remotion)

Each episode is a JSON file in `episodes/`. Compositions are `short-<id>` (1080×1920) and `wide-<id>` (1920×1080).

Setup (once):

    npm ci

Render (output goes to `out/`):

    ./render.sh                 # all short-* compositions
    ./render.sh short-latte wide-iphone

`render.sh` uses the preinstalled Linux headless Chromium when it exists; on macOS and elsewhere Remotion downloads its own browser on first render.

Next: ElevenLabs voiceover + word-timed captions, AI-generated scene art, long-form 16:9 template.
