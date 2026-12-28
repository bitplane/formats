---
id: complete-pc-complete-fax
name: "Complete PC / Complete Fax"
also_known_as: ["CPC"]
kinds: ["fax or scanned page"]
extensions: ["001", "cpf", "cfp"]
mime_types: []
platforms: ["DOS"]
developers: ["The Complete PC"]
first_released: "<=1988"
date_basis: "sourced limit: magazines of 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Complete PC / Complete Fax

Pages from the fax card "The Complete FAX" and the scanners of the company The Complete PC. Each page is a file of its own. The card was sold in 1988 for $499. Boca Research bought the company in May 1993.

## How to recognise it

- Fax: the files start `80 01 40 02`
- Scanners: `80 01 40 00`

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Type 1 | <=1990 | Fax, always 1,728 pixels wide | [cpctopbm](https://www.tuhs.org/Usenet/alt.sources/1990-December/003205.html) |
| Type 2 | not found | Hand scanner, before release 2.0 | as above |
| Type 3 | not found | Scanner, release 2.1 and later; the width can vary | as above |

## What opens it

| Program | What it does |
|---|---|
| `cpctopbm` by Steve Hayman | turns type 1 into PBM; the other types are not read |
| HiJaak (Inset Systems), 1990 | converts between this and other fax formats |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [cpctopbm, with a description of the format](https://www.tuhs.org/Usenet/alt.sources/1990-December/003205.html). The description came from the maker's technical support in 1990
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [PC World, October 1988](https://archive.org/details/pc_world-1988_10), page 123: a review of the card

## Samples

None recorded yet.

## Original software

- [Mirror of the FTP server of Boca Research, folder TheComplete](https://www.shot.org/mirrors/misc/mindcandydvd.com/pub/ftp.bocaresearch.com/TheComplete/), with a folder "Drivers&Software" (not checked: the site refuses automated readers)

## Related formats

- [PBM](../p/pbm-pgm-ppm.md): what `cpctopbm` writes

## Technical specification

From that description. The header has 100 bytes: the signature, the time and the date the fax came in, the resolution at 78, the first column at 79, and for type 3 the resolution at 90 and the bytes per line at 91.

Each line is a row of runs, white first, then black and white in turn. A byte from 1 to 64 stands for a run of 0 to 63 pixels; 65 to 104 stand for multiples of 64. A byte with the highest bit set holds 7 pixels directly. The byte 105 ends a line, and 127 is a white line. The file ends with four bytes of 105.

## Open questions and notes

- The files end in `.001`, `.002` and so on. `.cpf` and `.cfp` are the endings that WordStar 7 asked its users to give them: `.CPF` for the Complete FAX of the PC, `.CFP` for "Complete FAX/Portable". Whether the two differ inside is not said.

## Sources

- Date: [PC Magazine, 26 January 1988](https://archive.org/details/PC-Mag-1988-01-26), "Just the Fax": advertisement of the maker; [Profiles, February 1988](https://archive.org/details/PROFILES_Volume_5_Number_7_1988-02_Kaypro_Corp_US) lists the card too
- [PC World, October 1988](https://archive.org/details/pc_world-1988_10): review and advertisement
- [Wikipedia: Boca Research](https://en.wikipedia.org/wiki/Boca_Research): the sale of the company
- <https://www.tuhs.org/Usenet/alt.sources/1990-December/003205.html>
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": HiJaak and its fax formats
