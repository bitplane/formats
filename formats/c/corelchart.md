---
id: corelchart
name: "CorelChart"
also_known_as: []
kinds: ["vector"]
extensions: ["cch"]
mime_types: []
platforms: []
developers: ["Corel"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "CorelChart"
  pronom: ["x-fmt/310", "fmt/1312", "fmt/1313"]
  wikidata: ["Q48806624"]
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# CorelChart

CorelCHART was software included with [CorelDRAW](../c/coreldraw.md) version 3, 4 & 5. CorelCHART was able to make vector graphics charts and other tables using [CorelDRAW](../c/coreldraw.md) symbols (source: <https://books.google.com/books?id=hqQJaNzN9IcC&lpg=PA42&dq=%22corelchart%22&pg=PA42#v=onepage&q=%22corelchart%22&f=false)>.

CorelCHART was released with CorelDRAW in 1992, but dropped in 1994 with the release of [CorelDRAW](../c/coreldraw.md) 6 (source: [CorelDRAW](https://en.wikipedia.org/wiki/CorelDRAW)). CorelDRAW 6 for Windows95 (source: <https://web.archive.org/web/19961219005430/http://www.corel.com/products/graphicsandpublishing/draw6/index.htm)> does not show CorelCHART included, but CorelDRAW 6 for Macintosh (source: <https://web.archive.org/web/19961219022435/http://www.corel.com/products/macintosh/draw6mac/index.htm)> does.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| CorelCHART Document | not given | [x-fmt/310](https://pronom.nationalarchives.gov.uk/x-fmt/310) |
| CorelCHART Document | 3-4 | [fmt/1312](https://pronom.nationalarchives.gov.uk/fmt/1312) |
| CorelCHART Document | 5 | [fmt/1313](https://pronom.nationalarchives.gov.uk/fmt/1313) |

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- CorelDRAW 4 (1994); Windows 16-bit; full program
- Where: Corel CorelDraw 4 on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Format

CCH files have a [TIFF](../t/tiff.md) header, but are incompatible with the [TIFF](../t/tiff.md) format. 

- Versions 3 & 4 have the header values "`49 49 2A 00 B6 7A 00 00 33 44 46 2E 30 30 30 32 20 30 34 64 65 63 39 31`" or "3DF.0002 04dec91"
- Version 5 have the header values "`49 49 2A 00 56 FA 00 00 43 6F 72 65 6C 43 48 41 52 54 20 56 35 2E 30 00`" "CorelCHART V5.0".
- Adobe also released a Chart program with the [Persuasion](https://fileformats.archiveteam.org/wiki/Persuasion) software, 3DF files have the same format at versions 3 & 4 of CorelCHART. Including a Mac version with big-endian `4D 4D` at BOF.

#### Sample Files

- [CorelCHART v3 Sample](https://archive.org/download/coreldraw2.5foros2-cdrom/DRAW_OS2_CD.ISO/LIBRARY%2FCHART%2FSAMPLES%2FADVER.CCH)
- [CorelCHART version 5 sample file](https://archive.org/download/CorelDraw5/CorelDraw5_Disc1.iso/CHART%2FSAMPLES%2FCOMPUTER.CCH)

## Open questions and notes

- "bundled with CorelDRAW from 1992 to 1994"
- Other work: PNGCrushCS open issue #911 (Corel Designer, CorelChart, Corel R.A.V.E., CorelMOSAIC)

## Sources

- Date: <https://pronom.nationalarchives.gov.uk/x-fmt/310>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelChart), CC0
- <https://archive.org/details/corel-corel-draw-4-4.0-1994-02-english-cd>
- <https://pronom.nationalarchives.gov.uk/x-fmt/310>
