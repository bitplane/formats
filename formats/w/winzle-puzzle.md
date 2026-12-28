---
id: winzle-puzzle
name: "Winzle Puzzle"
also_known_as: []
kinds: ["raster"]
extensions: ["wzl"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1994"
registry_ids:
  just_solve: "Winzle Puzzle"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["winzlePuzzle"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Winzle Puzzle

Pictures from Winzle!, a jigsaw puzzle game for Windows 3.1. A file is a [BMP](../b/bmp.md) picture with its first 256 bytes scrambled.

## How to recognise it

Files start with `4F 40`. Bytes 14 to 17 are `25 0D 0D 0D`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | undoes the scrambling and saves an ordinary BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/beachware/GAMES/WINZLE/MASK.WZL>
- <http://cd.textfiles.com/aspcd9606/PROGRAMS/GAMETIME/SWIM121.ZIP> → *.WZL
- [dexvert samples: winzlePuzzle](https://sembiance.com/fileFormatSamples/image/winzlePuzzle/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): what the file is once it is put right
- [Weekly Puzzle JIG](../w/weekly-puzzle-jig.md): another puzzle game with changed BMP files

## Technical specification

Combine each of the first 256 bytes with `0D` by an exclusive or (XOR), and the file is a BMP. The rest is not changed.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- <http://fileformats.archiveteam.org/wiki/Winzle_Puzzle>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Winzle_Puzzle), CC0
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 482
