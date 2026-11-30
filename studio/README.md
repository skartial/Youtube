# Studio — animated Shorts pipeline (Remotion)

Each episode is a JSON file in `episodes/`. Render:

    npx remotion render src/index.ts DollarShort out/latte.mp4 \
      --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell

Next: ElevenLabs voiceover + word-timed captions, AI-generated scene art, long-form 16:9 template.
