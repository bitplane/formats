---
id: winzle-puzzle
name: "Winzle Puzzle"
also_known_as: []
kinds: ["raster"]
extensions: ["wzl"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Winzle Puzzle"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["winzlePuzzle"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Winzle Puzzle

Winzle! is a jigsaw puzzle game for Windows 3.1. It uses a custom .wzl format for its puzzle image files.

A .wzl file is apparently just a [BMP](../b/bmp.md) file with the first 256 bytes [XORed](https://fileformats.archiveteam.org/wiki/Exclusive_Or) with 0x0d, hence the magic number is 2 bytes: `4F 40`.

## How to recognise it

Names other tools give it: `Winzle puzzle`, `deark: winzle`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | separate converter: undoes the scrambling and writes an ordinary BMP |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)
- <http://cd.textfiles.com/beachware/GAMES/WINZLE/>
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/beachware/GAMES/WINZLE/MASK.WZL>
- <http://cd.textfiles.com/aspcd9606/PROGRAMS/GAMETIME/SWIM121.ZIP> → *.WZL
- [dexvert samples: winzlePuzzle](https://sembiance.com/fileFormatSamples/image/winzlePuzzle/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Winzle_Puzzle>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Winzle_Puzzle), CC0
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 482
