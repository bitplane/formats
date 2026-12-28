---
id: arcsoft-showbiz
name: "ArcSoft ShowBiz pictures"
also_known_as: ["DMT", "COV", "ATP", "DFT", "640"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["640", "cov", "dmt", "atp", "dft"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "<=2004"
date_basis: "sourced limit: the package at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# ArcSoft ShowBiz pictures

Pictures that come with ArcSoft ShowBiz, a program for cutting films and making DVDs: backgrounds for menus (themes), covers, titles and frames.

## How to recognise it

Only the endings are known.

## Versions and variants

Konvertor's list has five endings:

| Ending | Name in the list |
|---|---|
| `.640` | ShowBiz |
| `.atp` | ShowBiz title |
| `.cov` | ShowBiz cover |
| `.dft` | ShowBiz frame |
| `.dmt` | ShowBiz theme |

A later program by ArcSoft, TotalMedia, has themes and frames with the same endings. The start of these is known, see below.

## What opens it

| Program | What it does |
|---|---|
| ArcSoft ShowBiz (Windows) | the program itself |
| Konvertor (Windows, closed) | reads the files, by its own list |

None of the programs was run for this page.

## Documentation

No description was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the five endings
- [TrID's list for D](https://mark0.net/soft-trid-deflist-d.html), which names the themes, layouts and frames of TotalMedia
- [Manual of ShowBiz 2, page 42](https://www.manualsdir.com/manuals/41468/arcsoft-showbiz-2.html?page=42): a theme is an album of pictures for the background of a DVD menu, and one can make new ones

## Samples

None recorded yet.

## Original software

- [ArcSoft ShowBiz DVD](https://archive.org/details/tucows_353446_ArcSoft_ShowBiz_DVD) (January 2004) for Windows
- [ArcSoft ShowBiz DVD 2, trial version](https://archive.org/details/arcsoft-media-card-companion-arcsoft-try-before-you-buy-2004) (2004): the file `ShowBizDVD2_Trial.exe` on the disc "Try Before You Buy"
- [ArcSoft ShowBiz 3.5](https://archive.org/details/ArcSoft_ShowBiz_3.5) (2010) for Windows

None of them was unpacked for this page.

## Related formats

- [Arcsoft Album/Slide Show](../a/arcsoft-album-slide-show.md)

## Technical specification

The bytes of the ShowBiz files aren't described anywhere that was found. Files of TotalMedia with the same endings are known to TrID:

| Ending | Start | Files |
|---|---|---|
| `.dmt` | `28 04 00 00`, `ASMT`, with a JPEG picture at offset 1,064 | 170 |
| `.dft` | `10 04 00 00`, `ASFT` | 138 |

1,064 is 0428 hex, so the first number is the length of the heading. Whether ShowBiz wrote its files the same way isn't known.

## Open questions and notes

- Look at a theme of ShowBiz. If it has `ASMT` at offset 4, the JPEG picture follows the heading

## Sources

- The date: [ArcSoft ShowBiz DVD](https://archive.org/details/tucows_353446_ArcSoft_ShowBiz_DVD)
- [TrID's list for D](https://mark0.net/soft-trid-deflist-d.html)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [Manual of ShowBiz 2, page 42](https://www.manualsdir.com/manuals/41468/arcsoft-showbiz-2.html?page=42)
