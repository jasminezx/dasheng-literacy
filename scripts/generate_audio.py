"""Generate the static audio pack and its browser manifest with edge-tts."""

from __future__ import annotations

import argparse
import asyncio
import json
from pathlib import Path

try:
    import edge_tts
except ImportError as error:
    raise SystemExit(
        "edge-tts is not installed. Run `npm run setup-audio` first."
    ) from error


ROOT = Path(__file__).resolve().parents[1]
CUES_PATH = ROOT / "scripts" / "audio-cues.json"
OUTPUT_DIR = ROOT / "assets" / "audio"
MANIFEST_PATH = OUTPUT_DIR / "manifest.js"
DEFAULT_VOICE = "zh-CN-XiaoxiaoNeural"
DEFAULT_RATE = "-8%"
DEFAULT_PITCH = "+2Hz"
MAX_CONCURRENT_REQUESTS = 6


async def generate_cue(
    cue: dict[str, str], force: bool, semaphore: asyncio.Semaphore
) -> tuple[str, str]:
    output = OUTPUT_DIR / f"{cue['id']}.mp3"
    if force or not output.exists():
        async with semaphore:
            communicator = edge_tts.Communicate(
                cue["text"],
                cue.get("voice", DEFAULT_VOICE),
                rate=cue.get("rate", DEFAULT_RATE),
                pitch=cue.get("pitch", DEFAULT_PITCH),
                volume=cue.get("volume", "+0%"),
            )
            await communicator.save(str(output))
        print(f"generated {output.relative_to(ROOT)}")
    else:
        print(f"kept      {output.relative_to(ROOT)}")
    return cue["text"], f"assets/audio/{output.name}"


async def main(force: bool) -> None:
    cues = json.loads(CUES_PATH.read_text(encoding="utf-8"))
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(MAX_CONCURRENT_REQUESTS)
    entries = await asyncio.gather(
        *(generate_cue(cue, force, semaphore) for cue in cues)
    )
    manifest = dict(entries)
    MANIFEST_PATH.write_text(
        "window.PREGENERATED_AUDIO = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"wrote     {MANIFEST_PATH.relative_to(ROOT)} ({len(entries)} cues)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--force", action="store_true", help="regenerate existing MP3 files")
    arguments = parser.parse_args()
    asyncio.run(main(arguments.force))
