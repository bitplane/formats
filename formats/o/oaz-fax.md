---
id: oaz-fax
name: "OAZ Fax (NetFax)"
also_known_as: ["NetFax", "NetFax Manager"]
kinds: ["fax or scanned page"]
extensions: ["oaz", "xfx"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["OAZ Communications"]
first_released: "<=1990"
date_basis: "sourced limit: a review of the product"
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

# OAZ Fax (NetFax)

Fax pages of NetFax, a fax server for PC networks by the American company OAZ Communications: a board for one PC of the network, with programs for that PC and for the users. It ran on Novell NetWare and, in 1990, on NetBIOS networks. In 1990 NetFax Manager was the name of the programs, in 1992 that of the board; the user programs of 1992 were NetFax DOS and NetFax for Windows.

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
- [PC Magazine, 10 April 1990](https://archive.org/details/PC-Mag-1990-04-10), "LAN fax gateways": a review of NetFAX
- [OAZ press releases of 11 February 1992](https://mirror.cyberbits.eu/textfiles.com/computers/PRESSRELEASE/oaz.txt): NetFax Director and NetFax for Windows

## Samples

None recorded yet.

## Original software

- [netfax.EXE](http://web.archive.org/web/20010423075448/http://www.oaz.com:80/netfax.EXE), saved from the maker's site in 2001. The [page that offers it](http://web.archive.org/web/19980613232442/http://www.oaz.com:80/NetFax.html), of 1997 or 1998, calls it EMS Client: it sends faxes from a program on the PC and shows them. Whether it still uses `.oaz` files is not known. It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not known.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects (`OAZF`), so it is not counted as a reader here.

## Sources

- Date: [PC Magazine, 10 April 1990](https://archive.org/details/PC-Mag-1990-04-10)
- [OAZ press releases of 11 February 1992](https://mirror.cyberbits.eu/textfiles.com/computers/PRESSRELEASE/oaz.txt)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), 1992, pages 9-19 and 9-20
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 302
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/OazFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/OazFax)
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
- [NetFax datasheet](http://web.archive.org/web/19980613232442/http://www.oaz.com:80/NetFax.html) of OAZ, archived copy of June 1998
