---
id: avery-label-design
name: "Avery Label Pro and DesignPro"
also_known_as: ["LPD", "ZDP", "ZDL"]
kinds: ["document, catalogue or container"]
extensions: ["lpd", "zdp", "zdl", "avery", "cmdx"]
mime_types: []
platforms: ["DOS", "Windows", "Mac OS"]
developers: ["Avery Dennison"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: "Avery Labels"
  pronom: ["fmt/1329 fmt/1330 fmt/1331"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# Avery Label Pro and DesignPro

Labels and cards made with the programs that Avery offers for its label sheets. Label Pro came in the early 1990s, DesignPro in the late 1990s, and Avery Design & Print after them.

## How to recognise it

| Ending | Program | Form |
|---|---|---|
| `.lpd` | Label Pro 2.0 to 3.0 | begins with hex `CC AA 03 02` |
| `.zdp` | DesignPro 3.5 to 4.0 | Microsoft Compound File |
| `.zdl` | DesignPro 5.0 | Microsoft Compound File |
| `.avery` | Avery Design & Print | not looked at |

Mac files of Label Pro have type `MLPd` and creator `MLP*`. All their data are in the resource fork.

## Versions and variants

Avery's British website says that the first version of DesignPro came in 2001 with the ending `.zdp`, that this became `.zdl` in 2005, and that the Mac version uses `.cmdx`. The layout of `.cmdx` was not found.

## What opens it

| Program | What it does |
|---|---|
| Label Pro, DesignPro, Avery Design & Print | each makes and opens its own files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: Avery Labels](http://fileformats.archiveteam.org/wiki/Avery_Labels)
- [TrID's list for L](https://mark0.net/soft-trid-deflist-l.html) and [for Z](https://mark0.net/soft-trid-deflist-z.html)
- [Avery: retired software](https://www.avery.co.uk/software/retired-avery-software), on the endings of DesignPro

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No layout was found. TrID's samples of `.zdp` have a stream named `Contents`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ArchiveTeam wiki: Avery Labels](http://fileformats.archiveteam.org/wiki/Avery_Labels)
- [TrID's list for L](https://mark0.net/soft-trid-deflist-l.html)
- [for Z](https://mark0.net/soft-trid-deflist-z.html)
- [Avery: retired software](https://www.avery.co.uk/software/retired-avery-software)
