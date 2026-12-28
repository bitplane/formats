---
id: weekly-puzzle-jig
name: "Weekly Puzzle JIG"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["jig"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: perhaps 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Weekly Puzzle JIG

Pictures for a jigsaw puzzle game. The file is a [BMP](../b/bmp.md) picture with other letters at the start.

## How to recognise it

Files start with `JG` instead of `BM`. TrID also looks for the name "Walter A. Kuhn" inside.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | turns the file into an ordinary BMP |
| wuimg | reads it as a BMP |
| PNGCrushCS | reads the picture but leaves out the shapes of the pieces |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Weekly Puzzle", for "weekly" together with "jigsaw", and for jigsaw programs of 1995 to 2009. None of the programs there could be tied to this file. No site of the maker is known.

## Related formats

- [BMP](../b/bmp.md): the same file, but for the first two bytes
- [Winzle Puzzle](../w/winzle-puzzle.md): another puzzle game with changed BMP files

## Technical specification

Change the first two bytes from `JG` to `BM` and the file is a BMP. The size of the picture part is at byte 2, as in every BMP. What follows after it belongs to the game.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/JigsawPuzzle`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/JigsawPuzzle)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 470
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- [wuimg: `src/lib/dib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/dib.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
