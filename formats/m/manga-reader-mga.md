---
id: manga-reader-mga
name: "Manga Reader document (MGA, WMGA)"
also_known_as: ["Manga Document", "Web Manga Document"]
kinds: ["document, catalogue or container"]
extensions: ["mga", "wmga"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2008"
date_basis: "sourced: Manga Reader 0.8, the first version, is of January 2008 by the maker's site"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer", "samples"]
---

# Manga Reader document (MGA, WMGA)

Comics for the free Windows programs Manga Reader and Manga Creator. A file holds volumes, chapters and pages. An MGA file has the pictures inside, a WMGA file only their addresses on the web.

## How to recognise it

A ZIP file with `Manga.xml` in the folder `Content`.

## Versions and variants

- **MGA**: the pictures are in the file
- **WMGA**: `Manga.xml` has a web address for each page

## What opens it

| Program | What it does |
|---|---|
| [Manga Reader and Manga Creator](https://mangareader.wordpress.com/) (Windows) | show and make the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Manga Reader: [File Formats](https://mangareader.wordpress.com/features/file-formats/)

## Samples

None recorded yet.

## Original software

- Manga Reader and Manga Creator, free for Windows. Versions 0.8 to 1.5.6 (December 2010) are on the [download page](https://mangareader.wordpress.com/downloads/). They were not downloaded for this page

## Related formats

- [Atari MGA](../a/atari-mga.md): another format with the ending `.mga`

## Technical specification

`Manga.xml` has volumes, in them chapters, and in them pages.

| Part | Attributes |
|---|---|
| volume | `Id` (a number or title), `Order`, `IsExpanded` |
| chapter | `Id`, `Order`, `Name`, `IsExpanded` |
| page | `Id`, `Order`; the text is the path of the picture in the ZIP file, or its web address |

Only `Id` is required. A volume or chapter with the `Id` 0 isn't shown above the pages. `IsExpanded` is only for Manga Creator. `[Content_Types].xml` lists the kinds of files and may be missing.

Pictures can be JPEG, PNG, GIF, BMP, TIFF or WDP (HD Photo).

## Open questions and notes

- The page shows its examples of `Manga.xml` as pictures, so the exact names of the XML parts aren't confirmed here.

## Sources

- Date: [January 2008](https://mangareader.wordpress.com/2008/01/) and [downloads](https://mangareader.wordpress.com/downloads/), at the site of the program
- [File Formats](https://mangareader.wordpress.com/features/file-formats/)
