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
needs: ["date", "samples", "specification"]
---

# CrystalMaker document (CMTX, CMDF, CMDX)

Crystal structures made with CrystalMaker, a program that draws and turns models of crystals. There is a text format for exchange and a binary format for the program's own documents.

## How to recognise it

Binary documents of versions 2 to 4 start with `CMDFCrystalMakerM`, those of versions 5 and 6 with `CMD5(CrystalMaker) ` ([TrID list](https://mark0.net/soft-trid-deflist-c.html), from 22 and 1802 files). The makers' page gives no mark for the later ones.

## Versions and variants

- `.cmtx`: text, easy for people to read and write; `.cmt` in older use
- `.cmdf`: binary, versions 2 to 4 and 7 to 9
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

None recorded yet.

## Original software

- [CrystalMaker 11](https://crystalmaker.com/crystalmaker/download/) for Mac and Windows, with a free demonstration mode
- [CrystalMaker 10](https://crystalmaker.com/crystalmaker/download/legacy.html) for Mac and Windows, the maker's page of older versions
- [CrystalMaker for Mac](https://archive.org/details/tucows_205434_CrystalMaker), the Tucows copy of 2004 at the Internet Archive

## Related formats

- [Avery Label Pro and DesignPro](../a/avery-label-design.md): another `.cmdx`

## Technical specification

The text format is made of lines called cards. The release notes name `TYPE` (colours of elements and, from 10.7.3, of single sites), `BRNG` (between which distances bonds are drawn) and `NOTE`.

## Open questions and notes

None recorded yet.

## Sources

- [CrystalDiffract specifications](https://crystalmaker.com/crystaldiffract/specs/index.html)
- [release notes of CrystalMaker 10](https://crystalmaker.com/crystalmaker/release-notes/win/10/)
