---
id: gamma-fax-gmf
name: "Gamma Fax GMF"
also_known_as: ["GammaFax", "GammaLink fax"]
kinds: ["fax or scanned page"]
extensions: ["tif", "gam", "gmf"]
mime_types: []
platforms: ["DOS"]
developers: ["GammaLink"]
first_released: ">=1985"
date_basis: "sourced limit: the year GammaFax came out"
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

# Gamma Fax GMF

Fax pages of GammaFax, a fax board with a program for PCs by GammaLink. It came out in 1985 and was the first of its kind. Dialogic bought the company in 1994.

## How to recognise it

No fixed beginning was found. XnView's list has the ending `.gmf`. WordStar 7 names `.TIF` as the ending that the program gave its files, and asked its users to change it to `.GAM`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| Black Ice fax and imaging toolkits, closed | support a "GammaLink fax board format" |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a review of the GammaFax NA
- [Ardent Tool of Capitalism: GammaLink](https://ardent-tool.com/comms/Gammalink.html): the boards for Micro Channel PCs
- [Microsoft Knowledge Base, article Q138548](https://infania.net/misc/kbarchive/kb/138/Q138548/index.html): how to set up the later boards CP, XP, CPi and XPi, with the names of their programs
- [PC Magazine, 23 June 1987](https://archive.org/details/PC-Mag-1987-06-23), "PCs and Fax Get It Together": a review of the GammaFax system

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The saved pages of gammalink.com have nothing to download.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Files that end in `.TIF` may be ordinary [TIFF](../t/tiff.md) files. No source says it.
- PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date: [Wikipedia: GammaLink](https://en.wikipedia.org/wiki/GammaLink)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 169
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GammaFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GammaFax)
- [Black Ice: fax image file format](https://blackice.com/fileformatsFAX.htm)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
