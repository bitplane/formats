---
id: easy-cd-creator-label
name: "Easy CD Creator label"
also_known_as: ["JWL"]
kinds: ["document, catalogue or container"]
extensions: ["jwl"]
mime_types: []
platforms: ["Windows"]
developers: ["Adaptec", "Roxio"]
first_released: "<=1999"
date_basis: "sourced limit: version 4, the first with labels in files of their own, was announced in June 1999"
registry_ids:
  just_solve: "JWL"
  pronom: ["fmt/1644", "fmt/1645", "fmt/1646"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples"]
---

# Easy CD Creator label

Labels and covers for CDs, made with the label program of Easy CD Creator. Before version 4 the label was part of the file with the list of tracks. Later programs of Roxio kept the ending but changed the format.

## How to recognise it

From PRONOM and the ArchiveTeam wiki:

| Version | Start |
|---|---|
| 4 to 7 | Microsoft Compound File with a stream `Contents`. The stream begins with the letters `AJCD` or `ROXI`; that of Easy Media Creator 7 with `ROXI 4.10` |
| 8 to 11 | not a compound file. `ROXI ` in UTF-16, low byte first: `52 00 4F 00 58 00 49 00 20` |

TrID has seen `ROXI 5.00` at the start of files of the second kind. The 5.00 isn't the version of Easy CD Creator.

## Versions and variants

PRONOM keeps three: versions 4 and 5, versions 6 and 7, and versions 8 to 11.

## What opens it

| Program | What it does |
|---|---|
| Easy CD Creator | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Easy CD Creator](http://fileformats.archiveteam.org/wiki/Easy_CD_Creator)
- [ArchiveTeam wiki: JWL](http://fileformats.archiveteam.org/wiki/JWL)
- PRONOM: [versions 4-5](https://pronom.nationalarchives.gov.uk/fmt/1644), [6-7](https://pronom.nationalarchives.gov.uk/fmt/1645) and [8-11](https://pronom.nationalarchives.gov.uk/fmt/1646)
- [Roxio: history of the versions of Easy CD Creator 4](https://web.archive.org/web/20010413000705/http://www.roxio.com/en/support/ecdc/ecdc4vhist.html), archived
- [TrID's list](https://mark0.net/soft-trid-deflist-j.html)

## Samples

None recorded yet.

## Original software

- [Easy CD Creator 4 Standard Edition, with DirectCD 3](https://archive.org/details/AdaptecEasyCDCreatorStandardEditionIncludesAdaptecEasyCDCreator4AndDirectCD32000) for Windows, disc of 2000
- [Easy CD Creator 4.02d](https://archive.org/details/dell-adaptec-easy-cd), from Dell
- [Roxio CD Label Creator 5.0](https://archive.org/details/roxio_label_creator) (2001): only the label program
- [Easy CD & DVD Creator 6](https://archive.org/details/RoxioEasyCDDVDCreator66.1.1.40PN39745002182004)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ASCII.jp, 30 June 1999](https://ascii.jp/elem/000/000/303/303870/), in Japanese
- [ArchiveTeam wiki: JWL](http://fileformats.archiveteam.org/wiki/JWL)
- [PRONOM: versions 4-5](https://pronom.nationalarchives.gov.uk/fmt/1644)
- [PRONOM: versions 6-7](https://pronom.nationalarchives.gov.uk/fmt/1645)
- [PRONOM: versions 8-11](https://pronom.nationalarchives.gov.uk/fmt/1646)
- [Roxio: history of the versions](https://web.archive.org/web/20010413000705/http://www.roxio.com/en/support/ecdc/ecdc4vhist.html)
- [ArchiveTeam wiki: Easy CD Creator](http://fileformats.archiveteam.org/wiki/Easy_CD_Creator)
- [TrID's list](https://mark0.net/soft-trid-deflist-j.html)
