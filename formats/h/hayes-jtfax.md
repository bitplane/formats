---
id: hayes-jtfax
name: "Hayes JTFax"
also_known_as: ["JT Fax"]
kinds: ["fax or scanned page"]
extensions: ["001", "jtf"]
mime_types: []
platforms: ["DOS"]
developers: ["Quadram", "Hayes Microcomputer Products"]
first_released: "<=1988"
date_basis: "sourced limit: magazines of 1988"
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

# Hayes JTFax

Fax pages of JT Fax, a fax board or box with a DOS program. Quadram sold it first, in 1988 at the latest. Hayes bought the brand and its products from Quadram and its sister company Asher Technologies in June 1989.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.001`. `.JTF` is the ending that WordStar 7 asked its users to put in its place, because many fax programs used the same few endings. XnView lists `.JTF` too.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| HiJaak (Inset Systems), 1990 | converts between this and other fax formats |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": a table of the formats that the JT Fax 4800B converts
- [Compute!, July 1991](https://atarimagazines.com/compute/issue131/36_Hayes_JT_Fax_9600B.php): a review of the JT Fax 9600B

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date: [Computerworld, volume 22, number 27](https://archive.org/details/computerworld2227unse), 1988, and [Australian Personal Computer, April 1988](https://archive.org/details/apc_1988_04)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 188
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/HayesJtfax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/HayesJtfax)
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards"
- [Datapro report on fax boards](https://archive.org/details/bitsavers_dataproDatANCommunications1992Vol1570_8081282): the sale of 1989
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
