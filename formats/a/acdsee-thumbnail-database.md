---
id: acdsee-thumbnail-database
name: "ACDSee thumbnail database"
also_known_as: ["Thumb1.fpt"]
kinds: ["document, catalogue or container"]
extensions: ["fpt", "cdx"]
mime_types: []
platforms: ["Windows"]
developers: ["ACD Systems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# ACDSee thumbnail database

The small preview pictures that ACDSee, a picture viewer for Windows, keeps in its database, so that a folder it has seen before appears quickly.

## How to recognise it

By the names. In the folder of the database are `Thumb1.fpt`, `Thumb2.fpt` and `Thumb3.fpt`, with files ending in `.cdx` next to them.

## Versions and variants

By the guide of version 7.0, versions 4.0 and 5.0 kept [Photo Discs](../a/acdsee-photo-disc.md) in files of their own, version 6.0 and later in the database.

ACDSee saves single pictures in formats of its own too, see the related formats.

## What opens it

| Program | What it does |
|---|---|
| ACDSee (Windows, closed) | the program itself |
| Konvertor (Windows, closed) | reads the previews, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [Article of ACD Systems](https://support.acdsee.com/en/support/solutions/articles/60000475101) on clearing the database: names the files and the folder
- [ACDSee 7.0 User Guide](https://archive.org/details/manualzilla-id-5644677), which tells what the database is for
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format "ACDSEE Thumbnails"

## Samples

None recorded yet.

## Original software

- [ACDSee 7.0](https://archive.org/details/acdsee_20261212), installer
- [List of the PsL library, volume 5 number 9](http://cd.textfiles.com/pslv5nv09/FILES.BBS), which has ACDSee 1.5 for 16-bit and 2.1 for 32-bit Windows, both from June 1997. Whether they already kept these files isn't known
- [ACDSee 12.0.344](https://archive.org/details/acdsee-12-0-344-win-en), installer for Windows

## Related formats

- [ACDSee Image](../a/acdsee-image.md)

## Technical specification

The endings `.fpt` and `.cdx` are those of FoxPro, a database program: `.fpt` is a file for long contents and `.cdx` an index. So these are probably ordinary FoxPro files with one preview per record. That is a guess from the names, no file was opened.

In ACDSee Ultimate 2026 the folder is `AppData\Local\ACD Systems\Catalogs\190Ult\Default`. Other versions have other places. The article says that all the `.cdx` files and the three `Thumb` files can be deleted, but that the contents of offline media are then lost.

## Open questions and notes

- Look at a file with a program for FoxPro tables, and see how the previews are packed

## Sources

- Date: no source
- [ACDSee 7.0 User Guide](https://archive.org/details/manualzilla-id-5644677)
- [Article of ACD Systems](https://support.acdsee.com/en/support/solutions/articles/60000475101)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
