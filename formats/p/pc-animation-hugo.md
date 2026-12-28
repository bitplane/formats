---
id: pc-animation-hugo
name: "PC-Animation (Hugo)"
also_known_as: []
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["DOS"]
developers: ["Kaare Siesing"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PC-Animation (Hugo)

Short films in 16 colours from the games about the troll Hugo by the Danish company ITE. A picture has 320 × 200 pixels.

## How to recognise it

The text `PC-Animation Version 1.`. TrID's list gives more of it: a copyright line by Kaare Siesing follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI, but only with the standard colours of the EGA card |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/pcanim.rs`, source of a reader

## Samples

The files are part of the games.

## Original software

- [Hugo](https://archive.org/details/hugo_20220902_202209) (ITE, 1995, DOS): the Danish CD
- [Hugo 4](https://archive.org/details/hugo-classic-2-hugo-4) (ITE, 1997, Windows): the Norwegian version
- [Hugo Gold](https://archive.org/details/hugoldk) (ITE, 1999, Windows): the Danish version
- [Hugo Gold, demo](https://archive.org/details/hugo-gold-demo) (1999, Windows)

The file lists show no loose `.ani` files.

## Related formats

None known.

## Technical specification

From the source of na_game_tool.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 62 | text |
| 62 | 500 | length of each of up to 250 pictures, 2 bytes each, low byte first; 0 after the last one |
| 562 | | the pictures |

**First picture.** 32,000 bytes in four planes of 8000. The first plane has the lowest bit of the colours. A byte has 8 pixels, and the highest bit is the left one.

**Other pictures** change the one before. The place is a row and a plane, beginning with the first plane of the top row. The codes are:

| Code | Meaning |
|---|---|
| 0–127 | the byte in the row where the change begins. A byte with the number of bytes follows, and then the bytes. The place stays |
| 129 | end of the picture |
| 128, 130–255 | go on by (256 − code) planes. After the fourth plane comes the first one of the next row |

The palette is not in the file.

## Open questions and notes

The file doesn't say how fast the film runs. na_game_tool takes 10 pictures in a second.

## Sources

- Date: no source
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the text, the maker's name and the games
- [Wikipedia: Hugo](https://en.wikipedia.org/wiki/Hugo_(franchise)): the company
- [na_game_tool](https://nihav.org/game_tool.html)
