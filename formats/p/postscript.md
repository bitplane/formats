---
id: postscript
name: "PostScript"
also_known_as: []
kinds: ["vector"]
extensions: ["ps"]
mime_types: ["application/postscript"]
platforms: []
developers: ["Adobe"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/91", "x-fmt/406", "x-fmt/407", "x-fmt/408"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# PostScript

A language made by Adobe for describing pages, mainly for printers. A file is a program that draws text, shapes and pictures.

## How to recognise it

Begins `%!`, usually `%!PS`.

## Versions and variants

| Version | Date | What changed | PRONOM |
|---|---|---|---|
| Level 1 | 1984 | first version | [x-fmt/91](https://pronom.nationalarchives.gov.uk/x-fmt/91) |
| Level 2 | 1991 | several improvements | [x-fmt/406](https://pronom.nationalarchives.gov.uk/x-fmt/406), [x-fmt/407](https://pronom.nationalarchives.gov.uk/x-fmt/407) |
| 3 | 1997 | better colour, smooth shading, more filters | [x-fmt/408](https://pronom.nationalarchives.gov.uk/x-fmt/408) |

From [Wikipedia](https://en.wikipedia.org/wiki/PostScript).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads through Ghostscript; writes |
| netpbm pstopnm | turns pages into pictures, through Ghostscript |
| XnView | reads if Ghostscript is installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: PostScript](https://en.wikipedia.org/wiki/PostScript), with links to Adobe's reference manuals

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EPS](../e/encapsulated-postscript.md): one picture, made to be placed in another document
- [PDF](../p/pdf.md): Adobe's later page format

## Technical specification

Plain text made of commands, with the values written before the command that uses them. A position is counted in points, 1/72 inch. Lines starting with `%` are comments.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PostScript>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 364 (needs Ghostscript)
