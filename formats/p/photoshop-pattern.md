---
id: photoshop-pattern
name: "Photoshop pattern (PAT)"
also_known_as: ["Adobe Photoshop Pattern"]
kinds: ["texture"]
extensions: ["pat"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source for the year read"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Photoshop pattern (PAT)

A pattern file of Adobe Photoshop holds one or more small pictures that are repeated to fill an area. Each has a name and its own colour mode. The same ending is used by the unrelated [GIMP Pattern](../g/gimp-pattern.md) and [Ulead pattern](../u/ulead-pattern.md).

## How to recognise it

The file starts with the four letters `8BPT`.

## Versions and variants

The outer version number is 1. Each pattern has a colour mode, with the numbers that Photoshop uses elsewhere:

| Number | Mode |
|---|---|
| 0 | bitmap |
| 1 | grey |
| 2 | indexed |
| 3 | RGB |
| 4 | CMYK |
| 7 | multichannel |
| 8 | duotone |
| 9 | Lab |

## What opens it

| Program | What it does |
|---|---|
| [GIMP](https://www.gimp.org/) | loads grey and RGB patterns with 8 bits |
| [pat-parser](https://github.com/jardicc/pat-parser) | JavaScript library for grey, indexed and RGB patterns |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GIMP: `gimppattern-load.c`](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppattern-load.c), a reader
- [pat-parser: `main.ts`](https://github.com/jardicc/pat-parser/blob/974383ff0fdcd2871cffe68258dfb6076e6cb878/src/main.ts), another reader
- [psd-tools: `patterns.py`](https://github.com/psd-tools/psd-tools/blob/fe4cf82a1717e4e72aa7e3125ccc2f8a4ba5597d/src/psd_tools/psd/patterns.py): the same structure inside a PSD file. More than half of this project's latest changes are marked as written with an AI.

## Samples

- pat-parser has [test patterns](https://github.com/jardicc/pat-parser/tree/974383ff0fdcd2871cffe68258dfb6076e6cb878/test/patterns).

## Original software

Adobe Photoshop.

## Related formats

- [PSD](../p/psd.md): can contain the same pattern records
- [Photoshop brush](../p/photoshop-brush.md) and [Photoshop custom shapes (CSH)](../p/photoshop-custom-shape-csh.md): other libraries of the same program
- [Photoshop Color Swatches](../p/photoshop-color-swatches.md) and [Photoshop Gradient](../p/photoshop-gradient.md): its colours and blends

## Technical specification

All numbers have the high byte first.

**File header**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `8BPT` |
| 4 | 2 | version |
| 6 | 4 | number of patterns |

**Each pattern**

| Bytes | Content |
|---|---|
| 4 | version, 1 |
| 4 | colour mode |
| 2 | height |
| 2 | width |
| 4 | number of characters in the name, with the closing zero |
| 2 for each character | name, UTF-16 |
| 1 + 36 | length of the identifier and its text |
| 768 + 4 | only in indexed mode: 256 colours of 3 bytes, then 4 bytes of unsure meaning |
| 4 | version of the picture part, 3 |
| 4 | number of bytes that follow in the picture part |
| 16 | top, left, bottom, right, 4 bytes each |
| 4 | highest number of channels; 24 is usual, also for a grey pattern |
| | the channels |

**Each channel**

| Bytes | Content |
|---|---|
| 4 | 0 for an empty place: nothing more follows for this channel |
| 4 | length of the rest; 0 also means nothing more |
| 4 | bits for each point |
| 16 | top, left, bottom, right |
| 2 | bits for each point, once more |
| 1 | packing: 0 none, 1 PackBits |
| length − 23 | the points |

The colours stand in separate planes: red, green, blue. After the 24 places come two more, for a mask and for transparency. This is how psd-tools reads it. GIMP gets to the same point in another way: it jumps over 88 bytes after the third plane, which are the 22 empty places in between.

Packed data starts with a table of 2 bytes for each row, the packed length of that row. Then come the rows, each packed for itself. The packing is described on the page [TIFF](../t/tiff.md), where it is also called PackBits.

## Open questions and notes

- Data with 16 bits for each point is not covered by GIMP's reader.
- Adobe's own description of its file formats was not read for this page, because its site refuses automatic access.

## Sources

- [GIMP: `gimppattern-load.c`](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppattern-load.c)
- [pat-parser: `main.ts`](https://github.com/jardicc/pat-parser/blob/974383ff0fdcd2871cffe68258dfb6076e6cb878/src/main.ts)
- [psd-tools: `patterns.py`](https://github.com/psd-tools/psd-tools/blob/fe4cf82a1717e4e72aa7e3125ccc2f8a4ba5597d/src/psd_tools/psd/patterns.py)
