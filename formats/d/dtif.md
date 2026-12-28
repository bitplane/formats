---
id: dtif
name: "DTIF"
also_known_as: ["Digital Table Interchange Format"]
kinds: ["document, catalogue or container"]
extensions: ["dtif"]
mime_types: []
platforms: ["VMS", "Ultrix"]
developers: ["Digital Equipment Corporation"]
first_released: "<=1989"
date_basis: "sourced limit: a manual of that year names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# DTIF

DTIF (Digital Table Interchange Format) is Digital's format for tables: database results, spreadsheets with their formulas, and figures for charts. It belongs to the same Compound Document Architecture (CDA) as [DDIF](../d/ddif.md), which holds text, drawings and pictures. A DDIF document can store a DTIF table or point to one.

## How to recognise it

Like DDIF, the files are written in DDIS, a form of ASN.1. The outermost tag is "private 16382"; that of DDIF is "private 16383". DDIF files begin with `ff ff 7f`, so by the same rule a DTIF file should begin with `ff ff 7e`. No file was found to check this.

The usual extension on VMS is `.DTIF`. On a Macintosh connected through Digital's Pathworks the file type is `DTIF` and the creator `CDAD`.

## Versions and variants

The descriptor at the start holds two version numbers for the encoding. Digital's paper of 1990 names what came before:

| Year | What |
|---|---|
| 1985 | "generic table encoding" in the program VAX TEAMDATA |
| 1987 | a stronger design of it, the storage format of VAX DECalc 3.0a |
| by 1989 | DTIF, used by the parts of DECdecision |

## What opens it

| Program | What it does |
|---|---|
| DECdecision (VMS, closed) | shares tables between its spreadsheet, database and chart parts in this format |
| CDA converters and viewers (VMS, Ultrix, closed) | `CONVERT/DOCUMENT` and `VIEW` on VMS, `cdoc` and the viewers on Ultrix; `DTIF` is one of the input formats that came with the system |

## Documentation

- [CDA Reference Manual, volume 1](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PBD3A-TE_CDA_Reference_Manual_Volume_1_199006.pdf) and [volume 2](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PC02A-TE_CDA_Reference_Manual_Volume_2_199006.pdf), Digital, June 1990. Chapter 5 of volume 1 explains every part. Appendix C of volume 2 has the syntax with all tags; expressions and number formats have syntaxes of their own (CFE and ESF)
- [Digital Technical Journal, volume 2 number 1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf) (1990), page 28: "The Digital Table Interchange Format". Another paper in the issue is on DECdecision
- [DTIF(5)](https://archive.org/details/bitsavers_decvaxultrTEULTRIX4.0ReferencePagesSection5FileFor_9734167), page 5-32 of the Ultrix 4.0 reference pages, June 1990: a short overview
- [HP CDA Reference Manual, volume 2](https://archive.org/details/h42_HP_CDA_Reference_Manual_Volume_2): another edition with the same parts; only found by its text, not read

## Samples

None recorded yet.

## Original software

- [VMS consolidated software, November 1989](https://archive.org/details/vms-condist-1989-11), CD-ROMs of Digital's own products. The list on the first disc has DECdecision 1.0 and the CDA Converter Library for VMS 1.0
- [Ultrix 4.2 for RISC machines](https://archive.org/details/dec-ultrix-risc-4.2-os) and [Ultrix 4.4 for VAX](https://archive.org/details/dec-ultrix-vax-4.4-os), CD-ROMs of the system. That the converters are on them was not checked

None of them was opened for this page.

## Related formats

- [DDIF](../d/ddif.md): documents, drawings and pictures of the same architecture

## Technical specification

From Appendix C of the manual. The file is a stream of tag, length and value. The outermost part holds three others:

| Tag | Part | What is in it |
|---|---|---|
| 0 | descriptor | larger (0) and smaller (1) version of the program, its short name (2) and full name (3), larger (4) and smaller (5) version of the encoding |
| 1 | header | private data (0), title (1), date (4), references to other files (6), languages (7), preferences for a language (9), column types for general use (10) |
| 3 | tables | one table after another |

The parts of a table:

| Tag | Part |
|---|---|
| 0, 1 | largest number of columns, of rows |
| 2 | private data |
| 3 | description of the table: name, columns, ranges, symbols, how it is calculated |
| 4 | windows, the views of the table |
| 5 | rows, each a sequence of cells |

A cell has the number of its column, and may have its state (value, empty or error), its last value and the formula for it. Empty cells can be left out.

## Open questions and notes

- DOTS is a third format of the same family: it packs a DDIF or DTIF document and the files that it points to into one file.

## Sources

- Date: [Pathworks for Macintosh, Network Services User's Guide](https://archive.org/details/bitsavers_decdecnetpPBFKBTEPathworksforMacintoshNetworkServi_7559674) (1989), which also has the Macintosh file type
- [CDA Reference Manual, volume 1](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PBD3A-TE_CDA_Reference_Manual_Volume_1_199006.pdf)
- [CDA Reference Manual, volume 2](https://bitsavers.org/pdf/dec/vax/vms/layered_product/CDA/AA-PC02A-TE_CDA_Reference_Manual_Volume_2_199006.pdf)
- [Digital Technical Journal, volume 2 number 1](https://bitsavers.org/pdf/dec/dtj/dtj_v02-01_1990.pdf)
- [Ultrix 4.0 Reference Pages, section 5](https://archive.org/details/bitsavers_decvaxultrTEULTRIX4.0ReferencePagesSection5FileFor_9734167)
- <https://archive.org/details/vms-condist-1989-11>
- [DTIF(5)](https://archive.org/details/bitsavers_decvaxultrTEULTRIX4.0ReferencePagesSection5FileFor_9734167)
- [HP CDA Reference Manual, volume 2](https://archive.org/details/h42_HP_CDA_Reference_Manual_Volume_2)
