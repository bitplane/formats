---
id: adtech-perfectfax
name: "AdTech perfectfax"
also_known_as: ["AdTech Fax"]
kinds: ["fax or scanned page"]
extensions: ["f01", "adt"]
mime_types: []
platforms: ["DOS"]
developers: ["Adtech Micro Systems"]
first_released: "<=1990"
date_basis: "sourced limit: an advertisement for the fax board"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# AdTech perfectfax

Fax pages of PerfectFax, a fax board with a program for PCs. It was made by Adtech Micro Systems of Fremont, California, and cost $195 in 1990. A review of that year says that it had no editor for text or graphics and no "fancy file conversion engines".

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.F01`. `.ADT` is the ending that WordStar 7 asked its users to put in its place, because many fax programs used the same few endings. XnView lists `.ADT` too. ACT! templates and Advantage database tables use `.adt` as well, and TriGem SoftFax used `.F01`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [MicroTimes, 1 October 1990](https://archive.org/details/microtimesfallis00unse_11): the maker's advertisement, with a table that compares fax boards
- [PC/Computing, December 1990](https://archive.org/details/pc_computing-1990_12): a review

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has an entry with the signature `ADTF`, but names no source for it, so it is not used here.
- [FILExt: ADT](https://filext.com/file-extension/ADT) lists the ending as "AdTech Fax" (not checked: the site refuses automated readers).

## Sources

- Date: [MicroTimes, 1 October 1990](https://archive.org/details/microtimesfallis00unse_11), advertisement of Adtech Micro Systems
- [PC/Computing, December 1990](https://archive.org/details/pc_computing-1990_12)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 29
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AdTechFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AdTechFax)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
