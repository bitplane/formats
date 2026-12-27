---
id: smartfax
name: "SmartFax"
also_known_as: ["SmartFax48"]
kinds: ["fax or scanned page"]
extensions: ["001", "smf"]
mime_types: []
platforms: ["DOS"]
developers: ["American Data Technology"]
first_released: "<=1990"
date_basis: "sourced limit: a table of fax boards"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "original software"]
---

# SmartFax

Fax pages in black and white from SmartFax, a line of fax boards for PCs by American Data Technology. WordStar 7 gives the maker as "American Data Tech".

## How to recognise it

Files start with `FAX1D`. The program gave them the ending `.001`; `.SMF` is the one that WordStar 7 asked its users to put in its place.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its layout comes from XnView's converter |
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a table of the board's functions, with the formats it converts

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- Compression: CCITT Group 3

## Technical specification

This layout comes only from PNGCrushCS, which worked it out from XnView's converter. Low byte first. The header has 16 bytes. The width in bytes is at 5. The byte at 9 is 0 for 100 dots per inch from top to bottom, and anything else for 200. The page follows with CCITT Group 3 one-dimensional coding, lowest bit first. The height is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards"
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SmartFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SmartFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 412
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
