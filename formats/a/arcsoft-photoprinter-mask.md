---
id: arcsoft-photoprinter-mask
name: "ArcSoft PhotoPrinter mask (MSK)"
also_known_as: []
kinds: ["raster"]
extensions: ["msk"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "<=2002"
date_basis: "sourced limit: the date of the program's entry at a download site"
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

# ArcSoft PhotoPrinter mask (MSK)

A mask from PhotoPrinter, a program that prints several photos on a page. A mask probably gives a photo another outline than a rectangle.

## How to recognise it

Only the ending is known. Other programs use `.msk` too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ArcSoft PhotoPrinter (Windows) | the program itself |
| Konvertor (Windows, closed) | reads the file, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

- [ArcSoft PhotoPrinter](https://archive.org/details/tucows_316028_ArcSoft_PhotoPrinter) (2002) for Windows. The package was not unpacked for this page.

## Related formats

- [Arcsoft Album/Slide Show](../a/arcsoft-album-slide-show.md)
- [PhotoStudio Stamp](../p/photostudio-stamp.md)

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- Unpack the program and look at the first bytes of its masks. A mask is likely one byte or one bit for each pixel, behind a short head

## Sources

- The date: [ArcSoft PhotoPrinter](https://archive.org/details/tucows_316028_ArcSoft_PhotoPrinter)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
