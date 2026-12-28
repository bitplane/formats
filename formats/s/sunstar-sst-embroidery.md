---
id: sunstar-sst-embroidery
name: "Sunstar SST embroidery"
also_known_as: ["SWF"]
kinds: ["vector"]
extensions: ["sst"]
mime_types: []
platforms: []
developers: ["Sunstar"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Sunstar SST embroidery

A pattern for a Sunstar embroidery machine: a header of 160 bytes, all zero, and 3 bytes for each stitch. Sunstar's machines carry the name SWF.

## How to recognise it

The first 160 bytes are zero, according to libembroidery. The stitches follow.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

pyembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Sunstar and no other open reader. One reader is used here:

- [libembroidery: `format-sst.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-sst.c)

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing, and the start pages of the [maker's site](http://web.archive.org/web/20161209043022/http://www.sunstar.co.kr:80/) of 2002 and 2016 name no program.

## Related formats

- [Sunstar DAT embroidery](../s/sunstar-dat-embroidery.md): another Sunstar file
- [SWF EBD embroidery](../s/swf-ebd-embroidery.md): another format for SWF machines

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 160 | zeros |
| 160 | 3 each | stitch records |

One record is the horizontal move, the vertical move and a control byte. Moves count from the last position, in tenths of a millimetre.

| Bit of the control byte | Meaning |
|---|---|
| `01` | stop |
| `02` | move without a stitch |
| `10` | the vertical move is negative if this bit is clear |
| `40` | the horizontal move is negative |

A control byte of exactly `04` ends the pattern. The reader looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- The sign of the vertical move works the other way round from every other format in this family. With one reader it can't be checked.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [libembroidery: `format-sst.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-sst.c)
