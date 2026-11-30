# Niche research tools

Small scripts used for `research/niche-scan.md`. They need `yt-dlp` (`uv tool install yt-dlp`) and only read public YouTube search/channel pages.

| Script | What it does |
|---|---|
| `niche_scan.py OUTDIR` | For each niche query in its `Q` dict: top 60 all-time results (`ytsearch60:`) and this-calendar-year results (`sp=EgIIBQ`), saved as JSON per niche. Edit `Q` to test new niches. |
| `retry_missing.py SCRATCHDIR` | Re-fetches any niche file where YouTube returned results without view counts (it happens intermittently). Reads `SCRATCHDIR/raw2/*.json`. |
| `channel_info.py CHANNEL_ID ...` | Subscriber count plus view counts of the 12 newest videos and Shorts per channel. |

Scoring used in the report: all-time demand = median views of the top 20 all-time results; current supply = number of this-year results with 100K+ views; gap score = demand / (supply + 5).
