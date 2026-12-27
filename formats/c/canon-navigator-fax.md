---
id: canon-navigator-fax
name: "Canon Navigator Fax"
also_known_as: ["CAN", "Canon Navigator HD40 fax file"]
kinds: ["fax or scanned page"]
extensions: ["fax", "can"]
mime_types: []
platforms: ["DOS"]
developers: ["Canon"]
first_released: "<=1990"
date_basis: "sourced limit: the maker's video manual for the machine"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Canon Navigator Fax

Fax pages of the Canon Navigator HD40, a PC of 1990 with a telephone, a fax machine, a scanner and a printer built in. The machine keeps a page as a "fax file" when a fax comes in, when a page is scanned, or when a picture in another format is converted.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.FAX`. `.CAN` is the ending that WordStar 7 asked its users to put in its place, because many fax programs used the same few endings. XnView lists `.CAN` too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| Canon Navigator HD40 | its own format; converts pages to and from PCX and TIFF, says its manual |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Canon Navigator manual](https://archive.org/details/canon-navigator-manual-rus), in Russian: fax files, and a table of the conversions in the appendix
- [The Canon Navigator HD40 Video Manual](https://archive.org/details/TheCanonNavigatorHd40VideoManual1990), 1990
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants

## Samples

None recorded yet.

## Original software

- [Canon Navigator start-up disks](https://archive.org/details/canon-navigator-star-up-disk): disk images of the start-up disk and of MS-DOS 3.30 for the machine. They were not opened for this page

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages; whether it is used here was not found

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has an entry for the format whose signature `CNFX` has no source, so it is not used here.

## Sources

- Date: [The Canon Navigator HD40 Video Manual](https://archive.org/details/TheCanonNavigatorHd40VideoManual1990), 1990; only its description was read
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 86
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CanonNavFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CanonNavFax)
- [Canon Navigator manual](https://archive.org/details/canon-navigator-manual-rus), in Russian
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
