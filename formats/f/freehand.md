---
id: freehand
name: "FreeHand"
also_known_as: []
kinds: ["vector"]
extensions: ["fh3", "fh4", "fh5", "fh7", "fh8", "fh9", "fh10", "fh11", "fh", "fh2", "agd1"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Altsys", "Aldus", "Macromedia", "Adobe"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "FreeHand"
  pronom: ["x-fmt/303", "x-fmt/304", "x-fmt/53", "fmt/544", "fmt/545", "fmt/546", "fmt/547", "fmt/400", "fmt/1449", "fmt/1450"]
  wikidata: []
  loc: []
  dexvert: ["freeHandDrawing"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# FreeHand

FreeHand (Adobe FreeHand, Macromedia FreeHand, Aldus FreeHand; it went through several owners) is a now-discontinued vector graphic editor for Windows and Mac. Its native file format is a proprietary one that does not appear to have ever been publicly documented; however, somebody apparently reverse-engineered it to create the libfreehand library to process it. As this library is open-source, examining the sources will probably give some insights into the file structure.

Files are found in a number of extensions (and, for Mac versions, often with no extension at all), but the most common extensions are 'fh' followed by a version number, such as .fh10 for FreeHand 10.

## How to recognise it

Aldus FreeHand versions 1 & 2 were Macintosh only, so no official extensions are used. Lists of endings also give `.fh2` (which TrID uses for version 2), `.agd1` (the mark of versions 4 and 5) and plain `.fh`.

For FreeHand 7, 8, and 9, the first four bytes of the file will spell (in [ASCII](https://fileformats.archiveteam.org/wiki/ASCII)), AGD2, AGD3, and AGD4 respectively. In FreeHand 10, the text "FreeHand10" is within the first 24 bytes. Some other versions possibly also have "FreeHand" followed by a version number somewhere in the early part of the file. Also in early FreeHand formats [LZW](https://fileformats.archiveteam.org/wiki/LZW) compression was used, so some files may have "ALDUS LZW" for the first few bytes.

| Version | Extension | Year | Header | PRONOM | Opens |
|---|---|---|---|---|---|
| 1 |  | 1988 | acf3 | [fmt/1449](https://pronom.nationalarchives.gov.uk/fmt/1449) |  |
| 2 |  | 1988 | FHD2 | [fmt/1450](https://pronom.nationalarchives.gov.uk/fmt/1450) |  |
| 3 | FH3 | 1991 | FH31 | [x-fmt/303](https://pronom.nationalarchives.gov.uk/x-fmt/303) |  |
| 4 | FH4 | 1994 | AGD1 | [x-fmt/304](https://pronom.nationalarchives.gov.uk/x-fmt/304) |  |
| 4 & 5 | FH5 | 1995 | AGD1 | [x-fmt/53](https://pronom.nationalarchives.gov.uk/x-fmt/53) |  |
| 7 | FH7 | 1996 | AGD2 | [fmt/544](https://pronom.nationalarchives.gov.uk/fmt/544) |  |
| 8 | FH8 | 1998 | AGD3 | [fmt/545](https://pronom.nationalarchives.gov.uk/fmt/545) | FH3-8 |
| 9 | FH9 | 2000 | AGD4 | [fmt/546](https://pronom.nationalarchives.gov.uk/fmt/546) | FH5-9 |
| 10 | FH10 | 2001 | FreeHand10 | [fmt/547](https://pronom.nationalarchives.gov.uk/fmt/547) |  |
| 11 (MX) | FH11 | 2003 | FreeHand11 | [fmt/400](https://pronom.nationalarchives.gov.uk/fmt/400) |  |

Names other tools give it: `FreeHand drawing`, `Freehand 11 Project`.

## Versions and variants

| Version | Signature | Source |
|---|---|---|
| 1 | `acf3` | TrID |
| 2 | `FHD2` | TrID |
| 3 | `FH31` | TrID |
| 4 and 5 | `AGD1` | TrID |
| 7 | `AGD2` | TrID |
| 8 | `AGD3` | TrID |
| 9 | `AGD4` | TrID |
| 10 and MX (11) | `FreeHand10` or `FreeHand11` near the start | TrID |

The first version came out in 1988 and the last, MX, in 2003 (Wikipedia). PRONOM has entries [x-fmt/53](https://pronom.nationalarchives.gov.uk/x-fmt/53), [x-fmt/303](https://pronom.nationalarchives.gov.uk/x-fmt/303), [x-fmt/304](https://pronom.nationalarchives.gov.uk/x-fmt/304), [fmt/400](https://pronom.nationalarchives.gov.uk/fmt/400), [fmt/544](https://pronom.nationalarchives.gov.uk/fmt/544), [fmt/545](https://pronom.nationalarchives.gov.uk/fmt/545), [fmt/546](https://pronom.nationalarchives.gov.uk/fmt/546) and [fmt/547](https://pronom.nationalarchives.gov.uk/fmt/547).

## What opens it

| Program | What it does |
|---|---|
| libfreehand | decodes the picture: C++, MPL; its parser handles version 3 and versions 5 to 11 |
| soffice | separate converter |
| scribus | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Adobe_FreeHand)
- [File extensions itemized](http://www.file-extensions.org/adobe-freehand-mx-file-extensions)
- [Discussion of file format specs, or lack of same (archived)](https://web.archive.org/web/20151028155956/https://forums.adobe.com/thread/115280)
- [More discussion of FreeHand files](https://groups.google.com/forum/#!topic/macromedia.freehand/g6bGwP-YYks)

## Samples

- [dexvert samples: freeHandDrawing](https://sembiance.com/fileFormatSamples/image/freeHandDrawing/)

## Original software

- [FreeHand 1.0](https://winworldpc.com/product/freehand) (1988) for the Macintosh, by Altsys and Aldus, at WinWorld
- [FreeHand Graphics Studio 7](https://archive.org/details/macromedia-freehand-graphics-studio-7) (1996) at the Internet Archive

Links to versions 8 and 9 stand in the wiki's list below.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Sample Files & Software

- [Freehand 1,2 & 4 Sample Files](https://github.com/thorsted/pronom-research-week/tree/master/Freehand/Samples)
- [Freehand 7 Software & Sample Files](https://archive.org/details/macromedia-freehand-graphics-studio-7)
- [Freehand 8 Software & Sample Files](https://archive.org/details/Macromedia_Freehand_8.0.1_Macromedia_ZFHW801CD_1998)
- [dexvert samples](https://sembiance.com/fileFormatSamples/image/freeHandDrawing)
- [Freehand 8 30-day trial](https://archive.org/download/macromedia_flash4_zflwin40cd/Macromedia%20Flash%204%20%28ZFLWIN40CD%29%28Macromedia%2C%20Inc.%29%281999%29.iso/Macromedia%20Trials%2FFreeHand%208%2Ffreehand-trial.exe)
- [Freehand 9 Trial](https://archive.org/details/Studio4_201807) Needed to migrate older FH5 files.

### Programming libraries

- [libfreehand: Library to process FreeHand files](https://wiki.documentfoundation.org/DLP/Libraries/libfreehand)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FreeHand>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FreeHand), CC0
- [dexvert: `src/format/image/freeHandDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/freeHandDrawing.js)
- [libfreehand](https://github.com/LibreOffice/libfreehand)
- [Wikipedia: Adobe FreeHand](https://en.wikipedia.org/wiki/Adobe_FreeHand)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FreeHand drawing (generic))
- [TrID: FreeHand drawing (v2)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fh2-freehand.trid.xml)
