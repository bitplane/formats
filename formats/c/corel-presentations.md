---
id: corel-presentations
name: "Corel Presentations slide show"
also_known_as: ["SHW", "WordPerfect Presentations"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["shw", "mst", "prt"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["WordPerfect Corporation", "Corel"]
first_released: "1993"
date_basis: "release of WordPerfect Presentations 2.0"
registry_ids:
  just_solve: "Corel Presentations"
  pronom: ["fmt/877 fmt/878"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "software that opens it"]
---

# Corel Presentations slide show

Slides of the presentation program in WordPerfect Office. It was made from DrawPerfect. `.mst` files are masters, which give slides their look, and `.prt` files are templates. The ending `.shw` is also used by CorelSHOW, which has another format.

## How to recognise it

| Version | First bytes |
|---|---|
| 2 (from TrID) | hex `FF 57 50 43 10 00 00 00 0F 0A 02` |
| 3 (from TrID) | hex `FF 57 50 43 1A 00 00 00 0F 0F 01` |
| 7 and later | Microsoft Compound File |

The first two are the common start of WordPerfect files: FF and `WPC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Corel Presentations | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Corel Presentations](http://fileformats.archiveteam.org/wiki/Corel_Presentations)
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)

## Samples

- [dexvert samples: corelPresentations](https://sembiance.com/fileFormatSamples/document/corelPresentations/)

## Original software

- [Wikipedia: Corel Presentations](https://en.wikipedia.org/wiki/Corel_Presentations)

## Related formats

- [WordPerfect Graphics](../w/wordperfect-graphics.md): drawings of the same firm, with the same start
- [CorelSHOW presentation](../c/corelshow.md): the other `.shw`

## Technical specification

No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- [ArchiveTeam wiki: Corel Presentations](http://fileformats.archiveteam.org/wiki/Corel_Presentations)
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)
