---
id: brooktrout
name: "Brooktrout"
also_known_as: ["BRK", "Brooktrout 301", "Fax-Mail 96"]
kinds: ["fax or scanned page"]
extensions: ["301", "302", "300", "brk", "brt"]
mime_types: []
platforms: ["DOS"]
developers: ["Brooktrout Technology"]
first_released: "<=1987"
date_basis: "sourced limit: a review says that Fax-Mail 96 came out in July 1987"
registry_ids:
  just_solve: "Brooktrout"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["brooktroutFaxImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["versions", "original software"]
---

# Brooktrout

Fax pages of the fax cards of Brooktrout Technology, such as Fax-Mail 96 for PCs. That card came out in July 1987 as the fastest of three. Its programs turned PC Paintbrush (PCX) files into fax files and back, and could catch what a program sent to an Epson printer and make a fax file of it.

## How to recognise it

The file starts `BB 01 00 01 C8 00`, in the 7 files TrID used. The extensions are `.301`, `.302`, `.300`, `.brk` and `.brt`. WordStar 7 gives `.301` as the program's own ending; `.brk` is the one that WordStar wanted in its place.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: the 301 form; fax coding from a fixed boundary; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: BrooktroutFax](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax/BrooktroutFaxFile.cs), a reader
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a review of the Fax-Mail 96
- [PC Magazine, 26 January 1988](https://archive.org/details/PC-Mag-1988-01-26), "Just the Fax": a review of version 1.0
- [Compute!, July 1991](https://atarimagazines.com/compute/issue131/27_Brooktrout_FaxMail_.php): a review of the Fax-Mail 96

## Samples

- [dexvert samples: brooktroutFaxImage](https://sembiance.com/fileFormatSamples/image/brooktroutFaxImage/)

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The saved pages of brooktrout.com offer manuals and drivers for the boards, not the fax programs for DOS.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages

## Technical specification

From PNGCrushCS; no other source was found, and it does not say where its layout comes from. The header has 128 bytes. The width is at offset 9 and the height at 45, 2 bytes each, little-endian. The page follows with a fax packing, where white is 0.

## Open questions and notes

None recorded yet.

## Sources

- Date and what its programs do: [PC Magazine, 26 January 1988](https://archive.org/details/PC-Mag-1988-01-26), "Just the Fax"
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Brooktrout), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BrooktroutFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 75
- [PNGCrushCS: BrooktroutFax](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax/BrooktroutFaxFile.cs)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Brooktrout fax image`
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
