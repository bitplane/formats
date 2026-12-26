---
id: astound-presentation
name: "Astound presentation"
also_known_as: ["AWND", "AMAC"]
kinds: ["document, catalogue or container", "animation"]
extensions: ["asd", "smp", "asv", "asn", "ast"]
mime_types: ["application/astound"]
platforms: ["Classic Mac OS", "Windows"]
developers: ["Gold Disk", "Astound"]
first_released: "1992"
date_basis: "year on the ArchiveTeam wiki"
registry_ids:
  just_solve: "Astound Presentation"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "software that opens it"]
---

# Astound presentation

Slides with animation, sound and film, made with Astound. Gold Disk wrote the program. It belonged to the firm Astound later, and from 2001 to Genesys. `.asn` files are for the Astound Web Player.

## How to recognise it

| Version | Start |
|---|---|
| 1 for Mac | ASCII `DCDC` |
| 2 and 3 | ASCII `AWND` (Windows) or `AMAC` (Mac) |
| 4 to 8 | Microsoft Compound File with a stream `Astound Data`, which has the same data as the older files |

The older files end with `END`. The type code on a Mac is `DCDC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Astound | makes and opens the files |
| Astound Web Player | shows `.asn` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Astound Presentation](http://fileformats.archiveteam.org/wiki/Astound_Presentation)
- [List of web types](https://www.spstechnical.com/mimetypes.htm), with `application/astound` for `.asn`
- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

- [dexvert samples: astoundPresentation](https://sembiance.com/fileFormatSamples/document/astoundPresentation/)

## Original software

- [WinWorld: Astound Presentation 7.0](https://winworldpc.com/product/astound-presentation)

## Related formats

- [Animation Works project](../g/gold-disk-animation-works.md): animations of the same firm

## Technical specification

No layout was found. In TrID's samples of version 2 and 3 the name `LOTS` stands at offset 12, and other names of four letters follow in the file. Two companion files have starts of their own there: animations `.awa` with `GDAW` and at offset 8 `RSRC`, and moving figures `.act` with `ACTR` and at offset 8 `ps`.

## Open questions and notes

None recorded yet.

## Sources

- [ArchiveTeam wiki: Astound Presentation](http://fileformats.archiveteam.org/wiki/Astound_Presentation)
- [List of web types](https://www.spstechnical.com/mimetypes.htm)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
