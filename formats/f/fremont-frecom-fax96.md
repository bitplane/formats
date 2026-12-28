---
id: fremont-frecom-fax96
name: "Fremont / Frecom Fax96"
also_known_as: ["FreCom FAX96", "Fremont FAX96"]
kinds: ["fax or scanned page"]
extensions: ["fax", "f96"]
mime_types: []
platforms: ["DOS"]
developers: ["Fremont Communications"]
first_released: "<=1990"
date_basis: "sourced limit: a review of the fax board"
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

# Fremont / Frecom Fax96

Fax pages of FAX96, a fax board with a DOS program by Fremont Communications (FreCom) of Fremont, California. It cost $195 in 1990, when the maker advertised it as new. The program can turn other pictures into its fax format, but not the other way round.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.FAX`. `.F96` is the ending that WordStar 7 asked its users to put in its place, because many fax programs used the same few endings. XnView lists `.F96` too.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a review, and a table of the formats it converts
- [Modern Electronics, February 1991](https://archive.org/details/modern-electronics-february-1991): a review of the board, and of WYPIWYF LQ ("What You Print Is What You Fax"), a program by the same company that turned files made for Epson printers into fax pages
- [Dvorak's guide to PC connectivity](https://archive.org/details/dvoraksguidetopc0000dvor), 1992: has a table of fax formats and their endings. The book can only be borrowed, and only the lines that archive.org's search shows were read

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The address frecom.com now belongs to another firm.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date: [Compute!, April 1990](https://archive.org/details/compute-complete-set-nrp) and [Home Office Computing, April 1990](https://archive.org/details/home-office-computing-april-1990): advertisements
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards"
- [Modern Electronics, February 1991](https://archive.org/details/modern-electronics-february-1991)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 162
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FremontFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FremontFax)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
