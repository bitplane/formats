---
id: discus-cd-label
name: "Discus CD label"
also_known_as: ["CDL", "CD4", "Discus RE"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["cdl", "cd4"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Magic Mouse Productions"]
first_released: "<=2004"
date_basis: "sourced limit: packages of 2004; version 1 is older"
registry_ids:
  just_solve: "Discus"
  pronom: ["fmt/2103", "fmt/2104"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "software that opens it"]
---

# Discus CD label

Labels and covers for CDs and DVDs, made with Discus. A smaller form, Discus RE, came with Roxio Toast 5 to 7.

## How to recognise it

| Version | First bytes (hex) | Next four bytes |
|---|---|---|
| 2 | `CD CD 00 07` | `CANV` |
| 3 | `CD CD 20 07` | `CANV` |
| 4 | `CD CD 00 08` | `PREV` |

On a Mac the type code is `DISC`, and files of versions 2 and 3 have no ending. The wiki gives the first two rows together. TrID tells version 2 from version 3.

## Versions and variants

Versions 2 and 3 use `.cdl` on Windows. Version 4, the last, uses `.cd4` on both systems.

## What opens it

| Program | What it does |
|---|---|
| Discus | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Discus](http://fileformats.archiveteam.org/wiki/Discus)
- PRONOM: [versions 2-3](https://pronom.nationalarchives.gov.uk/fmt/2103) and [version 4](https://pronom.nationalarchives.gov.uk/fmt/2104)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)

## Samples

- [Tyler Thorsted's samples](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/Discus/Samples): eight files from Discus 2, 3.06, 3.13 and 4 and Discus RE 2.6, 2.7 and 3

## Original software

- [Demo for Windows](https://archive.org/details/tucows_356046_Discus) of March 2004
- [Discus 3.06](https://archive.org/details/tucows_204731_Discus) for the Macintosh, of April 2004
- [Discus from the extras of Roxio Toast 5.2.1](https://archive.org/details/magic-mouse-discus-roxio-toast-5.2.1-extras) for the Macintosh

None of them was opened for this page.

## Related formats

None known.

## Technical specification

No layout was found. TrID found the names `FONT`, `LAYR`, `MASK`, `PHOT`, `PREV` and `TEXT` in files of version 2, which look like the names of its parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: [demo for Windows](https://archive.org/details/tucows_356046_Discus)
- [PRONOM: versions 2-3](https://pronom.nationalarchives.gov.uk/fmt/2103)
- [PRONOM: version 4](https://pronom.nationalarchives.gov.uk/fmt/2104)
- [ArchiveTeam wiki: Discus](http://fileformats.archiveteam.org/wiki/Discus)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)
