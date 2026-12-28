---
id: most-cff-picture
name: "MOST crunched picture (CFF)"
also_known_as: ["Crunched File Format", "CFF"]
kinds: ["raster"]
extensions: ["cff"]
mime_types: []
platforms: ["Amiga"]
developers: ["Richard Wynn"]
first_released: "<=1989"
date_basis: "sourced limit: copyright years 1988 and 1989 in the text of version 1.26"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# MOST crunched picture (CFF)

Packed pictures for MOST, a viewer for text and IFF pictures on the Amiga. The program and packed files came on the MegaDisc collections of Australia.

## How to recognise it

`CFF` and the byte `01`. Packed text has the byte `00` in its place. TrID's definition, from 9 files, goes on with `To view pics use`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MOST 1.26 (Amiga) | shows the pictures |
| [cff-most](https://github.com/bitplane/cff-most) | unpacks the texts, not the pictures |

## Documentation

- [cff-most-test-data, `README.md`](https://github.com/bitplane/cff-most-test-data/blob/5cf752fb61cfef9504b97cd0309ac4f292dbebc3/README.md): has the text that came with MOST 1.26
- [cff-most-test-data, `cff_decode.py`](https://github.com/bitplane/cff-most-test-data/blob/5cf752fb61cfef9504b97cd0309ac4f292dbebc3/cff_decode.py): how the texts are packed
- [Just Solve: Most](https://fileformats.archiveteam.org/wiki/Most)
- [TrID: MOST compressed graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cff-most-gfx.trid.xml): the first bytes

## Samples

- [`CoverPic`](https://discmaster.textfiles.com/view/21003/BS1%20part%2034.zip/BS1%20part%2034/megadisc%20PD%2013.adf/ART_GALLERY/CoverPic) from MegaDisc 13, at DiscMaster (named by Just Solve, not opened)

## Original software

- [MOST for the Amiga](https://github.com/bitplane/cff-most-test-data/blob/5cf752fb61cfef9504b97cd0309ac4f292dbebc3/most-binary), the program itself
- LEAST 1.52, the program that packed the files, was not found by the author of cff-most

## Related formats

- [ILBM](../i/ilbm.md): the pictures before packing

## Technical specification

Known for texts only. The header has the mark, 44 bytes of text, the packed size, the size after unpacking and a starting value for the checksum, which is made with XOR. The packed data are read from the end to the start. No source says how much of this is the same for pictures.

## Open questions and notes

None recorded yet.

## Sources

- [cff-most-test-data, `README.md`](https://github.com/bitplane/cff-most-test-data/blob/5cf752fb61cfef9504b97cd0309ac4f292dbebc3/README.md)
- [cff-most-test-data, `cff_decode.py`](https://github.com/bitplane/cff-most-test-data/blob/5cf752fb61cfef9504b97cd0309ac4f292dbebc3/cff_decode.py)
- [Just Solve: Most](https://fileformats.archiveteam.org/wiki/Most)
- [TrID: MOST compressed graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cff-most-gfx.trid.xml)
