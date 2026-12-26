---
id: discus-cd-label
name: "Discus CD label"
also_known_as: ["CDL", "CD4", "Discus RE"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["cdl", "cd4"]
mime_types: []
platforms: ["Macintosh", "Windows"]
developers: ["Magic Mouse Productions"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "Discus"
  pronom: ["fmt/2103"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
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

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Discus | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Discus](http://fileformats.archiveteam.org/wiki/Discus)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No layout was found. TrID found the names `FONT`, `LAYR`, `MASK`, `PHOT`, `PREV` and `TEXT` in files of version 2, which look like the names of its parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ArchiveTeam wiki: Discus](http://fileformats.archiveteam.org/wiki/Discus)
- [TrID's list](https://mark0.net/soft-trid-deflist-d.html)
