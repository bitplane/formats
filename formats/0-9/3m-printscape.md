---
id: 3m-printscape
name: "3M Printscape document"
also_known_as: ["PSC", "STD"]
kinds: ["document, catalogue or container"]
extensions: ["psc", "std"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["3M", "SureThing"]
first_released: "2000"
date_basis: "year on the ArchiveTeam wiki, for the program"
registry_ids:
  just_solve: "3M Printscape"
  pronom: ["fmt/1275 fmt/1276"]
  wikidata: ["Q73675958"]
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "software that opens it"]
---

# 3M Printscape document

Cards, labels and gift bags made with a program that came with 3M paper. SureThing wrote version 1. Version 2 is a new program by another maker and cannot open the older files.

## How to recognise it

| Version | Ending | Start |
|---|---|---|
| 1.0 to 1.5 | `.std` | hex `4D 56 00 FF` |
| 2 | `.psc` | `II` or `MM`, as in TIFF, and ASCII `3M Printscape` at offset 298 |

`II` is for Windows and `MM` for the Mac. The creator code is `3MPs`, the type code `PSdF`. A `.psc` file has a TIFF header but does not open as a TIFF picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3M Printscape | makes and opens the files; version 1 and version 2 each only their own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: 3M Printscape](http://fileformats.archiveteam.org/wiki/3M_Printscape)
- [Tyler Thorsted: 3M Printscape](https://preservation.tylerthorsted.com/2023/05/19/3m-printscape/)

## Samples

- Folder `Plugins` on the disc of [version 2.0](https://archive.org/details/3MPrintscapeSoftwareVersion2.070-0710-5481-42002): 169 `.psc` files of April 2002, cards, banners and more

## Original software

- [Version 1.01](https://archive.org/details/3MPrintscapeSoftwareVersion1.01) for Windows, of February 2001, disc image
- [Version 2.0](https://archive.org/details/3MPrintscapeSoftwareVersion2.070-0710-5481-42002), of April 2002, disc image

None of them was opened for this page.

## Related formats

- [SureThing CD Labeler document](../s/surething-cd-labeler.md): the same ending `.std` and the same four bytes at the start as version 1

## Technical specification

No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- [ArchiveTeam wiki: 3M Printscape](http://fileformats.archiveteam.org/wiki/3M_Printscape)
- [Tyler Thorsted: 3M Printscape](https://preservation.tylerthorsted.com/2023/05/19/3m-printscape/)
- [Version 1.01](https://archive.org/details/3MPrintscapeSoftwareVersion1.01) and [version 2.0](https://archive.org/details/3MPrintscapeSoftwareVersion2.070-0710-5481-42002): lists of files
