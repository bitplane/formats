---
id: oaz-fax
name: "OAZ Fax (NetFax)"
also_known_as: ["NetFax", "NetFax Manager"]
kinds: ["fax or scanned page"]
extensions: ["oaz", "xfx"]
mime_types: []
platforms: ["DOS"]
developers: ["OAZ Communications"]
first_released: "<=1992"
date_basis: "sourced limit: WordStar's manual"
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

# OAZ Fax (NetFax)

Fax pages of NetFax Manager, a fax program by OAZ Communications.

## How to recognise it

No fixed beginning was found. The extensions are `.oaz` and `.xfx`; WordStar 7 names `.OAZ` as the program's own ending.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

No open program that reads it was found.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not known.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects (`OAZF`), so it is not counted as a reader here.

## Sources

- Date: [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), 1992, pages 9-19 and 9-20
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 302
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/OazFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/OazFax)
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
