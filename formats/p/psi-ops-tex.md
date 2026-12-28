---
id: psi-ops-tex
name: "Psi-Ops: The Mindgate Conspiracy texture"
also_known_as: ["ESPx"]
kinds: ["texture"]
extensions: ["w32"]
mime_types: []
platforms: ["Windows"]
developers: ["Midway Games"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Psi-Ops: The Mindgate Conspiracy texture

Textures of the Windows version of the game Psi-Ops: The Mindgate Conspiracy. The entry of a texture in the `.w32` archive has only a header. The pixels are at another place of the archive.

## How to recognise it

The archive starts with `ESPx`. A texture alone has no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_W32_ESPX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_W32_ESPX_TEX.java) and [`Plugin_W32_ESPX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_W32_ESPX.java)

## Samples

None recorded yet.

## Original software

- [Score 146 DVD-ROM](https://archive.org/details/score146dvd), April 2006, image of the DVD of a Czech magazine, with the full game Psi-Ops: The Mindgate Conspiracy for Windows
- [Psi-Ops: The Mindgate Conspiracy](https://archive.org/details/psi-ops-pc), Windows, 2004, as it was given away at MajorGeeks
- [Psi-Ops: The Mindgate Conspiracy](https://archive.org/details/psi-ops-the-mindgate-conspiracy-pc), Windows, with cover and manual
- [Psi-Ops, unfinished version](https://archive.org/details/PsiOpsTheMindgateConspiracyJan302004prototype), PlayStation 2, 30 January 2004; its files may be of another kind

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

**Archive:** `ESPx`, 6, an unknown number, the place and the length of a list of file kinds, the place and the length of the list of files, the place and the length of another list, and the place and the length of the names. The list of files starts with the number of files. Then come 24 bytes for each file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind, as 4 letters |
| 4 | 4 | kind, as a number |
| 8 | 4 | length |
| 12 | 4 | place of the name, counted from the start of the names |
| 16 | 4 | place of the file |
| 20 | 4 | not known |

**Texture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | length of the pixels, plus 20 |
| 12 | 12 | not known |
| 24 | 4 | number of sizes |
| 28 | 4 | not known |
| 32 | 4 | kind of pixels |
| 36 | 4 | not known |
| 40 | 4 | place of the pixels, counted from the start of the archive |

| Kind | Pixels |
|---|---|
| 12 | DXT1 |
| 14 | DXT3 |
| 15 | DXT5 |
| 18 | red, green, blue, opacity |
| 19 | 8 bits; the reader has no palette for them |

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Psi-Ops:_The_Mindgate_Conspiracy>
- [`Viewer_W32_ESPX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_W32_ESPX_TEX.java)
- [`Plugin_W32_ESPX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_W32_ESPX.java)
