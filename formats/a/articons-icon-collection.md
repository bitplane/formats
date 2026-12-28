---
id: articons-icon-collection
name: "ArtIcons icon collection"
also_known_as: ["ICC"]
kinds: ["icon or cursor"]
extensions: ["icc"]
mime_types: []
platforms: ["Windows"]
developers: ["Aha-Soft"]
first_released: "2002"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artIconsIconCollection"]
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# ArtIcons icon collection

A file that holds many icons, from ArtIcons, an icon editor for Windows by Aha-Soft.

## How to recognise it

The file starts `ICC0`, `01 00 00 00` and `ICON`, in the 7 files TrID used. The extension `.icc` is better known for colour profiles, a different thing.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ArtIcons (Windows) | makes and opens the files, from version 3.25 on |

No open reader was found.

## Documentation

No description of the bytes was found.

- Aha-Soft: [press release on ArtIcons 3.25](https://www.aha-soft.com/news/press13.htm), 18 November 2002, and [history of the versions](https://www.aha-soft.com/iconutils/history.htm)

## Samples

None recorded yet.

## Original software

- [ArtIcons Pro](https://archive.org/details/tucows_219096_ArtIcons_Pro) (2004) for Windows. The package was not opened for this page
- Aha-Soft's Icon Extractor and ArtIcons are offered by the maker
- Can export .ico, .png and .bmp from the maker's Icon Extractor

## Related formats

- [IconLover project](../a/aha-soft-icon-project.md): Aha-Soft's icon project files (`.icpr`) are another format, which starts `B7 49 43 50`

## Technical specification

Not written yet.

## Open questions and notes

- Version 3.25 of 16 November 2002 brought the format. Older copies, such as version 2.2 of 2000, don't have it

## Sources

- Date: [history of the versions](https://www.aha-soft.com/iconutils/history.htm)
- [Press release](https://www.aha-soft.com/news/press13.htm)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Art Icons Pro - IconCollection)
- <https://www.aha-soft.com/extract-icon/icon-extractor.htm>
- <https://www.aha-soft.com/news/rev15.htm>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Art Icons Pro - IconCollection`, `Art Icons Pro - IconProject`
