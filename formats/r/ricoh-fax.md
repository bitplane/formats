---
id: ricoh-fax
name: "Ricoh Fax"
also_known_as: ["Ricoh Fax Card", "DX-1 Adapter"]
kinds: ["fax or scanned page"]
extensions: ["001", "ric"]
mime_types: []
platforms: ["DOS"]
developers: ["Ricoh"]
first_released: "<=1992"
date_basis: "sourced limit: WordStar's manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["versions", "samples", "original software"]
---

# Ricoh Fax

Fax pages in black and white from a Ricoh product called FaxNet, as far as the text in the files shows.

## How to recognise it

The text `FAXNET / RICOH` is at offset 2. The extensions are `.001` and `.ric`. WordStar 7 names `.001` as the program's own ending; `.ric` is the one that WordStar wanted in its place. It calls the product "Ricoh Fax Card/DX-1 Adapter".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |
| HiJaak (Inset Systems), 1990 | converts between a fax format of Ricoh and others |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |
| PNGCrushCS | reads and writes; its source says that it follows XnView |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The front page of [Ricoh](https://www.ricoh.com) names no such product.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): how the page is packed
- [Ricoh IS30](../r/ricoh-is30-pig.md): scans from another Ricoh device

## Technical specification

Only PNGCrushCS describes it. The header has 256 bytes and does not give a size. The width is always 1728 pixels, and the height is the number of rows that are found. The rows are packed with Group 3, one-dimensional, with the lowest bit first. This was not checked against any other source.

## Open questions and notes

- PNGCrushCS's source says that its first reader for this format was invented, and that this one replaced it.

## Sources

- Date: [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), 1992, pages 9-19 and 9-20
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/RicohFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/RicohFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 390
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": HiJaak and its fax formats
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
