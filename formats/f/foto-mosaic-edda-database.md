---
id: foto-mosaic-edda-database
name: "Foto-Mosaic-Edda Database"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dat", "idx", "fmedb"]
mime_types: []
platforms: ["Windows"]
developers: ["Steffen Schirmer"]
first_released: "2004?"
date_basis: "sourced"
registry_ids:
  just_solve: "Foto-Mosaic-Edda Database"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# Foto-Mosaic-Edda Database

A collection of small pictures made by Foto-Mosaic-Edda, a Windows program by Steffen Schirmer that builds a large picture from many small ones.

## How to recognise it

Post-5.3.0 databases start with [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) `FMEDB`. Index files seem to start with the bytes `0D 4D 49 44 58 44 41 54 48 45 41 44 45 52`, which is 0x0D followed by "MIDXDATAHEADER" in [ASCII](https://fileformats.archiveteam.org/wiki/ASCII).

## Versions and variants

| Extension | Version of the program | Source |
|---|---|---|
| `.dat`, `.idx` | before 5.3.0 | ArchiveTeam wiki |
| `.fmedb`, `.idx` | 5.3.0 (2009) and later | ArchiveTeam wiki |

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| Foto-Mosaic-Edda (Windows, closed) | original program |

## Documentation

- [First website](https://web.archive.org/web/20041023064839/http://www.sixdots.de/mosaik/en/) (2004 archive)
- [Second website](https://fmedda.com/en/home)

## Samples

None recorded yet.

## Original software

- Foto-Mosaic-Edda, Windows, from [its maker](https://fmedda.com/en/home); whether it can still be downloaded was not checked

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Foto-Mosaic-Edda_Database>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Foto-Mosaic-Edda_Database), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Foto-Mosaic-Edda Data Base)
