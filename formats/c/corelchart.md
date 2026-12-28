---
id: corelchart
name: "CorelChart"
also_known_as: ["CCH"]
kinds: ["vector"]
extensions: ["cch", "3fx"]
mime_types: []
platforms: ["Windows", "OS/2"]
developers: ["Corel"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "CorelChart"
  pronom: ["x-fmt/310", "fmt/1312", "fmt/1313"]
  wikidata: ["Q48806624"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# CorelChart

Charts from CorelCHART, which came with [CorelDRAW](../c/coreldraw.md) versions 3, 4 and 5.

## How to recognise it

- Versions 3 and 4: `49 49 2A 00` at the start, then `3DF.0002 04dec91` at 8
- Version 5: `49 49 2A 00` at the start, then `CorelCHART V5` at 8

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| CorelCHART Document | not given | [x-fmt/310](https://pronom.nationalarchives.gov.uk/x-fmt/310) |
| CorelCHART Document | 3-4 | [fmt/1312](https://pronom.nationalarchives.gov.uk/fmt/1312) |
| CorelCHART Document | 5 | [fmt/1313](https://pronom.nationalarchives.gov.uk/fmt/1313) |

CorelCHART also keeps binary files with the ending `.3fx` in its folder `CHART\EFFECTS`: `PICTURES.3FX`, `SFX.3FX`, `VIRGIN.3FX` and `WASHES.3FX`. A list of Windows file types calls them "CorelChart Effect". Their layout is not described.

## What opens it

| Program | What it does |
|---|---|
| CorelCHART (Windows, OS/2; closed) | the program itself |

No open reader for the full picture was found.

## Documentation

- [PRONOM: x-fmt/310](https://pronom.nationalarchives.gov.uk/x-fmt/310), [fmt/1312](https://pronom.nationalarchives.gov.uk/fmt/1312) and [fmt/1313](https://pronom.nationalarchives.gov.uk/fmt/1313)
- [Notes on CorelCHART in a magazine](https://books.google.com/books?id=hqQJaNzN9IcC&lpg=PA42&dq=%22corelchart%22&pg=PA42#v=onepage&q=%22corelchart%22&f=false), from the ArchiveTeam wiki; not checked

## Samples

- Version 3: [ADVER.CCH](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/LIBRARY%2FCHART%2FSAMPLES%2FADVER.CCH), one of 301 on the disc of [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom)
- Version 5: [COMPUTER.CCH](https://archive.org/download/CorelDraw5/CorelDraw5_Disc1.iso/CHART%2FSAMPLES%2FCOMPUTER.CCH), one of 295 on the first disc of [CorelDRAW 5](https://archive.org/details/CorelDraw5)

- Effects: [PICTURES.3FX](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/CORELDRW%2FCHART%2FEFFECTS%2FPICTURES.3FX), [SFX.3FX](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/CORELDRW%2FCHART%2FEFFECTS%2FSFX.3FX), [VIRGIN.3FX](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/CORELDRW%2FCHART%2FEFFECTS%2FVIRGIN.3FX) and [WASHES.3FX](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/CORELDRW%2FCHART%2FEFFECTS%2FWASHES.3FX), on the disc of CorelDRAW 2.5 for OS/2, all of 24 August 1992. Not opened for this page.

## Original software

- [CorelDRAW 4](https://archive.org/details/corel-corel-draw-4-4.0-1994-02-english-cd) (1994), for Windows
- [CorelDRAW 5](https://archive.org/details/CorelDraw5) (1994), for Windows
- [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom), with files of 1992

None of them was opened for this page.

## Related formats

- [CorelDRAW](../c/coreldraw.md): the program it came with
- [TIFF](../t/tiff.md): has the same first four bytes, but nothing else in common

## Technical specification

What the ArchiveTeam wiki says:

### File Format

CCH files have a [TIFF](../t/tiff.md) header, but are incompatible with the [TIFF](../t/tiff.md) format. 

- Versions 3 & 4 have the header values "`49 49 2A 00 B6 7A 00 00 33 44 46 2E 30 30 30 32 20 30 34 64 65 63 39 31`" or "3DF.0002 04dec91"
- Version 5 have the header values "`49 49 2A 00 56 FA 00 00 43 6F 72 65 6C 43 48 41 52 54 20 56 35 2E 30 00`" "CorelCHART V5.0".
- Adobe also released a Chart program with the [Persuasion](https://fileformats.archiveteam.org/wiki/Persuasion) software, 3DF files have the same format at versions 3 & 4 of CorelCHART. Including a Mac version with big-endian `4D 4D` at BOF.

## Open questions and notes

- The wiki says CorelCHART was dropped in 1994 with CorelDRAW 6. [Wikipedia](https://en.wikipedia.org/wiki/CorelDRAW) dates CorelDRAW 6 to 24 August 1995. PRONOM gives 1992 to 1994 for the time it was sold.

## Sources

- Date: <https://pronom.nationalarchives.gov.uk/x-fmt/310>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelChart), CC0
- <https://archive.org/details/corel-corel-draw-4-4.0-1994-02-english-cd>
- <https://pronom.nationalarchives.gov.uk/x-fmt/310>
- [Inside CorelDRAW!](https://archive.org/details/insidecoreldraw0004gray), 1992, for the `.3fx` files
- File lists of the discs of [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom) and [CorelDRAW 5](https://archive.org/details/CorelDraw5)
