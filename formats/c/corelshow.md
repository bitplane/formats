---
id: corelshow
name: "CorelSHOW presentation"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["shw", "shr", "shb"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "1992"
date_basis: "sourced limit: the year of the program"
registry_ids:
  just_solve: "SHW_(Corel)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["corelSHOW"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# CorelSHOW presentation

Slide shows made with CorelSHOW, a program that came with CorelDRAW 3, 4 and 5. Later Corel Presentations took the same ending, `.shw`, for another format.

## How to recognise it

`RIFF`, four bytes of length, and then one of the types below. `LIST` follows at offset 12 and `INFO` at offset 20.

## Versions and variants

| Type at offset 8 | File |
|---|---|
| `shw4` | presentation, version 4 |
| `shw5` | presentation, version 5 |
| `shr5` | `.shr`, for the player program, version 5 |
| `shl5` | `.shb`, background, version 5 |

What version 3 wrote was not found.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/riff.c) | takes out a small picture of each slide, [according to dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/document/corelSHOW.js) |
| CorelSHOW | the closed program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve wiki: SHW (Corel)](http://fileformats.archiveteam.org/wiki/SHW_(Corel))

## Samples

- [`40WNNR.ZIP`](http://cd.textfiles.com/monstmedia/GRAPHICS/40WNNR.ZIP), which holds `40WINNER.SHW`, from an old shareware CD
- [CorelDRAW 5](https://archive.org/details/CorelDraw5): `SHOW/SAMPLES/LESSON.SHW` of 19 May 1994, `SHOW/SAMPLES/SAMPLE.SHW` and `SHOW/BACKGRDS/SAMPLE.SHB` on the first disc (not opened)
- [CorelDRAW 4](https://archive.org/details/coreldraw4oem): `ENGLISH/SHOW/BACKGRDS/SAMPLE.SHB` of 1 February 1994 (not opened)
- [CorelDRAW 3, Spanish edition](https://archive.org/details/d-3-b-2-span): `LIBRARY/SHOW/BACKGRDS/BLKWHT.SHB` and `CLASSIC.SHB` of 9 November 1992 (not opened)

## Original software

- [CorelDRAW 3](https://archive.org/details/corel_draw_3.0), 1992, the CD, for Windows
- [CorelDRAW 3, Spanish edition](https://archive.org/details/d-3-b-2-span), on a disc of PC Magazine, February 1996
- [CorelDRAW 4](https://archive.org/details/coreldraw4oem), an edition sold with computers
- [CorelDRAW 5](https://archive.org/details/CorelDraw5), 1994 and 1995

None of them was opened for this page.

## Related formats

- [CorelDRAW](../c/coreldraw.md): drawings from the same package
- [CorelChart](../c/corelchart.md): charts from the same package

## Technical specification

The file is a RIFF container: blocks with a name of four letters, a length of four bytes with the low byte first, and data. No description of the blocks for slides was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, CorelDRAW](https://en.wikipedia.org/wiki/CorelDRAW): CorelSHOW came with version 3 in May 1992
- [Just Solve wiki: SHW (Corel)](http://fileformats.archiveteam.org/wiki/SHW_(Corel)): types and endings
- Bytes at offsets 12 and 20: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [dexvert: `corelSHOW.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/document/corelSHOW.js)
- [deark: `riff.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/riff.c)
