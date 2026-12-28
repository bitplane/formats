---
id: everex-everfax
name: "Everex Everfax"
also_known_as: ["EverFax 24/96"]
kinds: ["fax or scanned page"]
extensions: ["fax", "efx", "ef3"]
mime_types: []
platforms: ["DOS"]
developers: ["Everex Systems"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# Everex Everfax

Fax pages of EverFax 24/96, a fax modem by Everex Systems for PCs. It came as a card or as a box, and its programs run under DOS: EFAX, and KEYFAX, which stays in memory. Pictures in PCX, IMG or TIFF had to be converted to the fax format before they could be sent.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.FAX`. WordStar 7 asked its users to change it to `.EFX` for "Mode C" and `.EF3` for "Mode B", because many fax programs used the same few endings. XnView lists `.efx` and `.ef3` too. [eFax](../e/efax.md) files also use `.efx`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Mode B | <=1992 | not found | [WordStar 7 manual](https://archive.org/details/wordstar-7-manual) |
| Mode C | <=1992 | not found | as above |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a review of the board and its programs
- [Microsoft Knowledge Base, article Q74534](https://jeffpar.github.io/kbarchive/kb/074/Q74534): MS-DOS 5.0 needs version 4.22 of EFAX or a later one
- [HylaFAX: Everex 24/96D](https://legacy.hylafax.org/site1/Modems/everex-2496d.html): notes on the modem by the maker of a fax program for Unix

## Samples

None recorded yet.

## Original software

- [EFax4, release A](http://web.archive.org/web/20010424150632/http://everex.com:80/support/faq/efax4_a.exe) (DOS), from the maker's site. The [list of fax programs](http://web.archive.org/web/1996/http://www.everex.com:80/supp/techlib/faxpc.html) there dates it 10 May 1994. It was not opened for this page.

The same list names EFax4 release C, EFax3, EFax2.2, KeyFax 2.3, a program that converts EFax files (`EFAX2PCX`) and one that cuts them (`FAXSNIP`). No saved copy of these was found. By that list, older cards need changed hardware for EFax3 and EFax4.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.
- What "Mode B" and "Mode C" mean isn't explained in WordStar's manual.

## Sources

- [Microsoft Knowledge Base, article Q74534](https://jeffpar.github.io/kbarchive/kb/074/Q74534)
- Date: [Datapro report on fax boards](https://archive.org/details/bitsavers_dataproDatANCommunications1992Vol1570_8081282): announced in November 1989
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 143
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/EverexFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/EverexFax)
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards"
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
- [PC fax software at Everex](http://web.archive.org/web/1996/http://www.everex.com:80/supp/techlib/faxpc.html)
