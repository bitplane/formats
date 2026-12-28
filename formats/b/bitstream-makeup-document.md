---
id: bitstream-makeup-document
name: "Bitstream MakeUp document and picture library"
also_known_as: ["MKU", "PXL"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["mku", "pxl"]
mime_types: []
platforms: ["Windows"]
developers: ["Bitstream"]
first_released: "<=1992"
date_basis: "sourced limit: version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Bitstream MakeUp document and picture library

Files of Bitstream MakeUp, a program for Windows 3.0 that turns words into pictures: letters that are bent, coloured or filled, with clip art beside them. Bitstream is best known as a maker of fonts.

## How to recognise it

| Ending | What it is | How it starts, by TrID's list |
|---|---|---|
| `.mku` | document | `0.1` and then zeros up to offset 38 at least |
| `.pxl` | picture library | a zero byte at 5, then `Compound Object` and a zero |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bitstream MakeUp (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the document](https://mark0.net/soft-trid-deflist-m.html), `mku.trid.xml` in its pack of definitions, from 4 files
- [TrID's definition of the picture library](https://mark0.net/soft-trid-deflist-p.html), `pxl-mku.trid.xml` in its pack of definitions, from 11 files
- [WinWorld](https://winworldpc.com/product/bitstream-makeup): what the program is

## Samples

None recorded yet.

## Original software

- [Bitstream MakeUp 1.0 and 1.1](https://winworldpc.com/product/bitstream-makeup) (1992) at WinWorld

They were not opened for this page.

## Related formats

- [Bitstream Speedo font (SPD)](../b/bitstream-speedo-font.md): a font format by the same maker

## Technical specification

In the document a `/` stands at 597 and at 600, a space at 603 and a `:` at 606. So text of the form 12/31/92 23:59 starts at 595, which is a date and a time. Another `/` stands at 655. Further on is a file name that ends in `.MKU`.

The rest isn't known.

## Open questions and notes

- The guide of [Li'l Bits Star Trek Font Pack](https://archive.org/details/bitstream-lil-bits-the-star-trek-font-pack-17051-a01) (1992), a set of Bitstream's fonts, says that MakeUp needs newer files to work with it. So there may be two versions

## Sources

- Date: [WinWorld](https://winworldpc.com/product/bitstream-makeup), which dates version 1.0 to 1992
- [TrID's definition of the document](https://mark0.net/soft-trid-deflist-m.html), `mku.trid.xml` in its pack of definitions
- [TrID's definition of the picture library](https://mark0.net/soft-trid-deflist-p.html), `pxl-mku.trid.xml` in its pack of definitions
- [Li'l Bits Star Trek Font Pack](https://archive.org/details/bitstream-lil-bits-the-star-trek-font-pack-17051-a01)
