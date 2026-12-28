---
id: crystalmaker-document
name: "CrystalMaker document (CMTX, CMDF, CMDX)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["cmtx", "cmdf", "cmdx", "cmd5", "cmt"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["CrystalMaker Software"]
first_released: "<=2022"
date_basis: "sourced limit: [release notes](https://crystalmaker.com/crystalmaker/release-notes/win/10/) of CrystalMaker 10.7.3, 21 June 2022, which extend the text format; the binary kinds are older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# CrystalMaker document (CMTX, CMDF, CMDX)

Crystal structures made with CrystalMaker, a program that draws and turns models of crystals. There is a text format for exchange and a binary format for the program's own documents.

## How to recognise it

Binary documents of versions 2 to 4 start with `CMDFCrystalMakerM`, those of versions 5 and 6 with `CMD5(CrystalMaker) ` ([TrID list](https://mark0.net/soft-trid-deflist-c.html), from 22 and 1802 files). The makers' page gives no mark for the later ones.

## Versions and variants

- `.cmtx`: text, easy for people to read and write; `.cmt` in older use
- `.cmdf`: binary, versions 2 to 4 and 7 to 9; the ending also occurs on text files
- `.cmd5`: binary, versions 5 and 6
- `.cmdx`: binary, versions 10 and 11

## What opens it

| Program | What it does |
|---|---|
| [VESTA](https://jp-minerals.org/vesta/en/doc/VESTAch18.html) (closed, free) | reads `.cmt` and `.cmtx` |
| [CrystalDiffract](https://crystalmaker.com/crystaldiffract/specs/index.html) (closed), by the same maker | reads the text and the binary files |

## Documentation

- [CrystalDiffract specifications](https://crystalmaker.com/crystaldiffract/specs/index.html): which kind belongs to which version
- [release notes of CrystalMaker 10](https://crystalmaker.com/crystalmaker/release-notes/win/10/): changes of the text format

## Samples

- [`example.cmdf`](https://github.com/partridgejiang/Kekule.js/raw/09cf6aae0f982354e88d76feeca71e9e8df698df/test/_chemFiles/MIME_Examples/example.cmdf) (2,655 bytes): paragonite, a mica. In spite of its ending this file is text

## Original software

- [CrystalMaker 11](https://crystalmaker.com/crystalmaker/download/) for Mac and Windows, with a free demonstration mode
- [CrystalMaker 10](https://crystalmaker.com/crystalmaker/download/legacy.html) for Mac and Windows, the maker's page of older versions
- [CrystalMaker for Mac](https://archive.org/details/tucows_205434_CrystalMaker), the Tucows copy of 2004 at the Internet Archive

## Related formats

- [Avery Label Pro and DesignPro](../a/avery-label-design.md): another `.cmdx`

## Technical specification

The text format is made of lines called cards. The release notes name `TYPE` (colours of elements and, from 10.7.3, of single sites), `BRNG` (between which distances bonds are drawn) and `NOTE`.

The file under Samples has these cards, among others. What they mean was worked out from the values:

| Card | Content |
|---|---|
| `TITL` | title |
| `NOTE` | text over several lines |
| `CELL` | the three lengths and three angles of the unit cell |
| `SPGR` | space group |
| `XYZR` | the part that is shown: from and to, in each direction |
| `BKCL` | colour of the background, as three numbers from 0 to 1 |
| `BMAX` | two elements and the longest bond between them |
| `TYPE` | then a line for each element: name, radius, three parts of the colour |
| `ATOM` | then a line for each atom: element, label, x, y, z |

## Open questions and notes

None recorded yet.

## Sources

- [CrystalDiffract specifications](https://crystalmaker.com/crystaldiffract/specs/index.html)
- [release notes of CrystalMaker 10](https://crystalmaker.com/crystalmaker/release-notes/win/10/)
- The file under Samples: the cards
