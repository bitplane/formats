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

- [ArcSoft PhotoPrinter](https://archive.org/details/tucows_316028_ArcSoft_PhotoPrinter) (2002) for Windows
- [ArcSoft PhotoPrinter 2000](https://archive.org/details/EpsonStylusColor580PrinterSoftwareArcSoftPhotoPrinter2000CPD-108462000) (2000), in the folder `Titles/PhotoPrinter 2000` of a disc that came with an Epson printer
- [ArcSoft PhotoPrinter 4, trial version](https://archive.org/details/arcsoft-media-card-companion-arcsoft-try-before-you-buy-2004) (2002): the file `PhotoPrinter4_Trial.exe` on the disc "Try Before You Buy"

None of them was unpacked for this page.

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
