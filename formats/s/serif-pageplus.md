---
id: serif-pageplus
name: "Serif PagePlus document (PPP, PPX, PPB)"
also_known_as: ["PagePlus publication", "PagePlus template", "PagePlus book"]
kinds: ["document, catalogue or container"]
extensions: ["ppp", "ppx", "ppb"]
mime_types: []
platforms: ["Windows"]
developers: ["Serif"]
first_released: "~1991"
date_basis: "sourced: [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Serif_PagePlus), versions 1 to 3; Wikipedia gives 1990 for the launch"
registry_ids:
  just_solve: "Serif_PagePlus"
  pronom: ["fmt/671", "fmt/672", "fmt/673", "fmt/674", "fmt/675", "fmt/676", "fmt/677", "fmt/678", "fmt/679", "fmt/680", "fmt/681", "fmt/1529", "fmt/1530", "fmt/1531", "fmt/1532", "fmt/1533", "fmt/1534", "fmt/1535", "fmt/1536", "fmt/1537"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "software that opens it"]
---

# Serif PagePlus document (PPP, PPX, PPB)

Pages laid out with PagePlus, a cheap desktop publishing program for Windows. Serif sold it from about 1990 and replaced it with Affinity Publisher in June 2019.

## How to recognise it

Depends on the version, see the table. In the newer ZIP files, the text inside has the root `SerifXML`.

## Versions and variants

| Version | Kind of file |
|---|---|
| 1 to 3 | its own binary form |
| 4 (1996) to X2 (2007) | OLE compound file, `D0 CF 11 E0` |
| X3 (2008) to X9 (2015) | ZIP file, `PK 03 04` |

- `.ppx` is a template and `.ppb` a book.
- Version 8 was written anew and reads files of versions 1 to 7.

## What opens it

| Program | What it does |
|---|---|
| PagePlus (closed) | the original program; last build of 28 April 2017 |

## Documentation

- [Serif PagePlus](http://fileformats.archiveteam.org/wiki/Serif_PagePlus), Just Solve the File Format Problem: with the numbers in PRONOM
- [Wikipedia, PagePlus](https://en.wikipedia.org/wiki/PagePlus)

## Samples

- [Just Solve](http://fileformats.archiveteam.org/wiki/Serif_PagePlus) names the samples of the program dexvert, `document/pagePlus`

## Original software

- [PagePlus X9](https://archive.org/details/serif-pageplus-x9) with its last update, and the user guide

## Related formats

- [DrawPlus](../d/drawplus.md) and [Serif PhotoPlus](../s/serif-photoplus.md): files of the sister programs

## Technical specification

- No description was found.

## Open questions and notes

- The Affinity programs cannot open these files.

## Sources

- [Serif PagePlus](http://fileformats.archiveteam.org/wiki/Serif_PagePlus)
- [Wikipedia, PagePlus](https://en.wikipedia.org/wiki/PagePlus)
- <https://archive.org/details/serif-pageplus-x9>
