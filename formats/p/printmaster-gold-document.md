---
id: printmaster-gold-document
name: "PrintMaster Gold document"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["car", "ban", "cal", "sig", "biz", "bro", "cer", "env", "fax", "lbl", "let", "not", "nws"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1300", "fmt/1302"]
  wikidata: []
  loc: []
  dexvert: ["printMasterDocument"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering", "documentation"]
---

# PrintMaster Gold document

A page made with PrintMaster Gold, a Windows program for making cards, signs, banners and calendars.

## How to recognise it

A Microsoft compound file, beginning `D0 CF 11 E0 A1 B1 1A E1`. Inside, it holds the text `PrintMaster Gold Document` (TrID, from 230 files; the ArchiveTeam wiki).

## Versions and variants

| Version | How to tell | Source |
|---|---|---|
| 1 | begins `MLSDOC`; not a compound file | [PRONOM fmt/1302](https://pronom.nationalarchives.gov.uk/fmt/1302), ArchiveTeam wiki |
| 2 to 18.1 | a compound file; the Print Shop and American Greetings programs of versions 10 to 23 share it | [PRONOM fmt/1300](https://pronom.nationalarchives.gov.uk/fmt/1300), ArchiveTeam wiki |

The [PrintMaster](../p/printmaster.md) page has a table of the project types and their extensions.

## What opens it

No open reader for the full picture was found.

## Documentation

None found.

## Samples

- [A card project made with PrintMaster 4](https://web.archive.org/web/19980505093924/http://printmaster.com/images/gallery/freeseas/seastemp/vday4.car)

## Original software

- PrintMaster Gold, a Windows program, is on [archive.org](https://archive.org/search?query=title%3A%28printmaster+gold%29) in several versions

## Related formats

- [PrintMaster](../p/printmaster.md): the clip art files, and the history of the program

## Technical specification

Not known. Only the outer file, a Microsoft compound file, is understood.

## Open questions and notes

- Any tool for compound files can open the outer file, which has a stream called `Contents`. The page inside has not been worked out.
- TrID lists 13 extensions: `.biz`, `.ban`, `.bro`, `.cal`, `.car`, `.cer`, `.env`, `.fax`, `.lbl`, `.let`, `.not`, `.nws` and `.sig`. Each is a kind of project.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PrintMaster Gold document)
- <https://archive.org/search?query=title%3A%28printmaster+gold%29>
- <http://fileformats.archiveteam.org/wiki/PrintMaster>
