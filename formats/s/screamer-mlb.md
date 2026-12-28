---
id: screamer-mlb
name: "Screamer MLB textures"
also_known_as: ["MLB", "COL"]
kinds: ["texture"]
extensions: ["mlb"]
mime_types: []
platforms: ["DOS"]
developers: ["Graffiti"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Screamer MLB textures

Textures of the race tracks in the game Screamer for DOS. The pixels of all textures lie side by side in one picture that is 256 pixels wide. A list in front says where each texture is. The palette is in a file of its own with the ending `.COL`.

## How to recognise it

There is no signature. The file has the same name as its track in the game's archive, such as `MAP1.MLB`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all textures of a file as one picture |
| [ScreamerTrilogy](https://github.com/ronaldmannak/ScreamerTrilogy) | a new version of the game for the Mac; a script in it reads the list of textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_MLB_MLBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MLB_MLBTEX.java) and [`Plugin_MLB`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MLB.java)
- ScreamerTrilogy: [`archive_formats.py`](https://github.com/ronaldmannak/ScreamerTrilogy/blob/fb7fb8160eb971b2cf96dde1b8ef63501bf27cce/NativeRenderer/Games/screamer/Runtime/Tools/archive_formats.py)

## Samples

None recorded yet.

## Original software

- [Screamer, demo](https://archive.org/details/Screamer_1020) (Graffiti, 1995, DOS)
- [Screamer, full game](https://archive.org/details/screamer-1995_202611) (1995, DOS)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

**List of textures.** 16 bytes for each, ended by 16 zeroes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind |
| 4 | 4 | place of the list of frames, or 0 |
| 8 | 4 | width, at most 256 |
| 12 | 4 | height, at most 256 |

**List of frames.** The number of frames, a second number that ScreamerTrilogy calls "phase", and then the place of each frame. A texture that doesn't move has one frame.

**Pixels.** One byte each. The place of a frame is that of its first pixel. The next row of the texture starts 256 bytes further on, whatever its width is.

**Palette.** 768 bytes: 256 colours of red, green and blue, with values from 0 to 63.

## Open questions and notes

- Game Extractor doesn't use the list of textures and shows one large picture. It only doubles the values of the palette, so its pictures are darker than they should be.
- In the archives of the game (`.DAT`) the names are scrambled and the files can be packed with LZW. ScreamerTrilogy explains both.
- The textures lie inside the `.DAT` archives. The demo has them in the folder `GFX`, such as `MAP1.DAT`, the full game in `SCREAMER/GFX`, such as `MAP1H.DAT`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Screamer_%281995_video_game%29>
- [`Viewer_MLB_MLBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MLB_MLBTEX.java)
- [`Plugin_MLB`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MLB.java)
- [`archive_formats.py`](https://github.com/ronaldmannak/ScreamerTrilogy/blob/fb7fb8160eb971b2cf96dde1b8ef63501bf27cce/NativeRenderer/Games/screamer/Runtime/Tools/archive_formats.py)
- [Screamer, demo, on archive.org](https://archive.org/details/Screamer_1020): maker
