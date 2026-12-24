---
id: msx2-dd-graph
name: "MSX2 DD-Graph"
also_known_as: ["Dot Designer's Club"]
kinds: ["raster"]
extensions: ["cmp", "pl5"]
mime_types: []
platforms: ["MSX2"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# MSX2 DD-Graph

Pictures from DD-Graph, a drawing program for MSX2 computers. RECOIL's list calls it "Dot Designer's Club". Nothing more was found about it.

## How to recognise it

There is no signature. The first three bytes are the width in pairs of pixels (1 to 128), the height (1 to 212) and a number not larger than the height. The extension is `.cmp`, and the colours are in a file with the same name and `.pl5`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width in bytes, two pixels each |
| 1 | 1 | height |
| 2 | 1 | number of rows at the top that are stored as they are |
| 3 | | packed pixels |

Zero bytes are left out, and flag bits tell where they were. The flags are packed in the same way. The data comes in groups for 64 bytes of the picture, which run on from one row to the next. A group is:

1. One byte, which says which of the next 8 flag bytes are in the file.
2. Those flag bytes. A missing one is 0. Together they have 64 bits, one for each byte of the picture.
3. The bytes of the picture whose bit is 1. The others are 0.

In all flags the highest bit comes first, and 1 means that the byte is in the file. After the first rows, each row holds only the difference (XOR) from the row above. The upper 4 bits of a byte are the left pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8126](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8126)
