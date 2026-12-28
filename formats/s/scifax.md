---
id: scifax
name: "SciFax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["sci"]
mime_types: []
platforms: ["DOS"]
developers: ["Cognition Sciences"]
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

# SciFax

Fax pages of SciFax, a fax program or fax board by Cognition Sciences. Nothing more was found about the maker.

## How to recognise it

No fixed beginning is known. The files end in `.SCI`. Scilab, a program for mathematics, uses the same ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| Ulead ImagePals 2, MediaStudio and VideoStudio, and Adobe PhotoStyler 2.0, with Ulead's free add-on UF2FAX of 1995 ([archive](https://archive.org/details/UF2FAX_ZIP)) | its [read-me file](https://archive.org/download/UF2FAX_ZIP/UF2FAX.ZIP/README.TXT) lists `SCI (SciFax)` |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not known.

## Open questions and notes

- PNGCrushCS has an entry with this name whose header (`SF`) has no source, so it is not used here.
- TrID, dexvert, deark and RECOIL do not know this format.
- [FILExt: SCI](https://filext.com/file-extension/SCI) is said to name GraphicConverter for Windows as a program that used the name SciFax too (not checked: the site refuses automated readers).

## Sources

- Date: [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), 1992, page 9-20
- [UF2FAX: README.TXT](https://archive.org/download/UF2FAX_ZIP/UF2FAX.ZIP/README.TXT), 22 June 1995
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 399
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SciFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SciFax)
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
