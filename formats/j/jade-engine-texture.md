---
id: jade-engine-texture
name: "Jade engine texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Ubisoft"]
first_released: "<=2003"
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

# Jade engine texture

Textures of games that use Ubisoft's Jade engine, such as Beyond Good & Evil and the Prince of Persia games from The Sands of Time on. Each texture has a header of 32 bytes or more. Palettes are separate entries of the game's big files.

## How to recognise it

The first four bytes are FF. At offset 20 is the number CAD01234 and at offset 28 the number C0DEC0DE (hexadecimal, stored with the low byte first, so `DE C0 DE C0` is at 28).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.bin` files of Beyond Good & Evil and shows the pictures with a palette |
| [pop-bf-lab](https://github.com/FulGerNet/pop-bf-lab) | shows, takes out and replaces textures of Prince of Persia games with the same engine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_24_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_24_TEX.java) and [`Plugin_BIN_24`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_24.java)
- pop-bf-lab: [`textures.py`](https://github.com/FulGerNet/pop-bf-lab/blob/76ac78a10751a08fda67e8d5f711171e6f2d9605/bf_lab/textures.py)
- [Game Extractor, `Viewer_BIN_43_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_43_TEX.java): the textures of Prince of Persia: Revelations

## Samples

None recorded yet.

## Original software

- [Prince of Persia: The Sands of Time, limited version](https://archive.org/details/pop-pc-limited), a demo for Windows
- [Prince of Persia: The Sands of Time, demo](https://archive.org/details/pop4demo), November 2003, for Xbox
- [Beyond Good & Evil, French edition](https://archive.org/details/Ubisoft_Beyond_Good_Evil_French_Version_2004_Win98SE_FRE), for Windows; three CDs
- [Beyond Good & Evil, version of 14 August 2003](https://archive.org/details/BeyondGoodEvilAug142003prototype), before the game was finished

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Offsets are counted from the four FF bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | −1 |
| 4 | 4 | not known |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 8 | not known |
| 20 | 4 | CAD01234 |
| 24 | 4 | not known |
| 28 | 4 | C0DEC0DE |

**Prince of Persia.** After these 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 32 | 4 | version |
| 36 | 4 | kind of pixels |
| 40 | 4 | width of the stored picture |
| 44 | 4 | height of the stored picture |
| 48 | 4 | not known |
| 52 | | the pixels |

| Kind | Pixels | Start of the pixels |
|---|---|---|
| 0 | blue, green, red and perhaps opacity | 52; 50 when the version is 20000 (hexadecimal) |
| 1 | 8 bits with a palette | 56; the 4 bytes before are the number of the palette's entry |
| 5 | DXT1 | 52; 56 from version 3 on |
| 6 | DXT3 | 52 |
| 7 | DXT5, or blue, green, red, opacity | 52; 56 in Prince of Persia: Revelations |
| 11 | 4 bits, grey, the low half first | 52; 60 from version 4 on |

The palette for kind 1 has 256 colours of 4 bytes: blue, green, red, opacity.

In Prince of Persia: Revelations the number at 32 is 4, and one more unknown number comes before the pixels. For kind 1 the number of the palette's entry is at 56 and the pixels start at 60. The palette starts 4 bytes after the start of its entry.

**Beyond Good & Evil.** The pixels start at offset 32 and are numbers of colours, with 8 bits, or with 4 bits and the high half first. The bottom row comes first. The palettes are entries of their own. Their length tells the kind: 48 or 64 bytes for 16 colours, 768 or 1,024 bytes for 256 colours, with 3 or 4 bytes each: blue, green, red and perhaps opacity. Another entry of the archive says which palette belongs to a picture.

## Open questions and notes

- The two readers describe different games. No reader of both was found.
- pop-bf-lab takes the first row as the top one, Game Extractor as the bottom one. The first remarks in its code that this is on purpose.

## Sources

- Date: <https://en.wikipedia.org/wiki/Beyond_Good_%26_Evil_(video_game)>
- [`Viewer_BIN_24_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_24_TEX.java)
- [`Plugin_BIN_24`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_24.java)
- [`textures.py`](https://github.com/FulGerNet/pop-bf-lab/blob/76ac78a10751a08fda67e8d5f711171e6f2d9605/bf_lab/textures.py)
- [Game Extractor, `Viewer_BIN_43_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_43_TEX.java)
