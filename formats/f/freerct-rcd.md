---
id: freerct-rcd
name: "FreeRCT data file (RCD)"
also_known_as: ["RCD", "RCDF"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["rcd"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["FreeRCT project"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# FreeRCT data file (RCD)

The data file of FreeRCT, a free theme park game. It is a row of numbered blocks: pictures, texts, sounds and descriptions of rides, shops and scenery. Its pictures come in two kinds, with 256 colours and with 32 bits per pixel. Both leave out clear pixels.

## How to recognise it

The file starts with the letters `RCDF` and a 32-bit version number.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| file version 1 (15 September 2011) | first version | [`data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst) |
| file version 2 (29 March 2014) | an `INFO` block at the start is required | [`data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst) |
| `8PXL` version 1 (15 September 2011) | first picture block, without offsets | [`data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst) |
| `8PXL` version 2 (23 June 2012) | *x* and *y* offsets added | [`data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst) |
| `32PX` version 1 (11 December 2013) | pictures with 32 bits per pixel | [`data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst) |

## What opens it

| Program | What it does |
|---|---|
| FreeRCT | the game loads the files; its helper program `rcdgen` makes them from PNG pictures and a text file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeRCT, `data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst): the project's own description of the format
- [FreeRCT, `sprite_data.cpp`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/src/sprite_data.cpp): the reader for both picture blocks

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

**File.** `RCDF`, a 32-bit version, then blocks. Blocks are numbered from 1, and other blocks point to them by number; 0 means "none". A block starts with four letters, a 32-bit version and a 32-bit length that doesn't count these 12 bytes.

**`8PXL`, 256 colours.**

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | *x* offset, signed |
| 6 | 2 | *y* offset, signed |
| 8 | 4 each | place of each row from the start of this table; 0 = the row is empty |

A row is a list of runs:

- one byte: the low 7 bits are the number of clear pixels since the end of the last run; bit 7 is set in the last run of the row
- one byte: the number of pixels
- the pixels, one byte each

The colours are numbers into a palette that is built into the game. It isn't in the file.

**`32PX`, 32 bits per pixel.** The same first 8 bytes, then the rows one after another. A row starts with a 16-bit length that counts itself too; it is 0 for the last row. Then come runs. The upper two bits of the first byte are the kind, the lower six the number of pixels:

| Kind | What follows |
|---:|---|
| 0 | red, green and blue for each pixel; fully solid |
| 1 | one opacity byte for the whole run, then red, green and blue for each pixel |
| 2 | nothing: clear pixels |
| 3 | a layer number, an opacity byte, then one byte per pixel; the game replaces these with a colour chosen by the player |

A byte of 0 ends the row, and the rest of it is clear. An opacity of 255 is solid.

Rows go from top to bottom. The reader refuses `8PXL` pictures larger than 300 × 500 and `32PX` pictures larger than 2,000 × 1,200.

## Open questions and notes

- The document describes many more blocks, which say which picture belongs to which view of a ride or a guest. They aren't repeated here.

## Sources

- [FreeRCT, `data_format.rst`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/developer_documentation/data_format.rst)
- [FreeRCT, `sprite_data.cpp`](https://github.com/FreeRCT/FreeRCT/blob/4a79e010daab093577fd1dc4b09c1acc5f9115d7/src/sprite_data.cpp)
