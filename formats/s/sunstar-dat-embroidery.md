---
id: sunstar-dat-embroidery
name: "Sunstar DAT embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["dat"]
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

# Sunstar DAT embroidery

A pattern for a Sunstar embroidery machine: a 256-byte header and 3 bytes for each stitch.

## How to recognise it

The stitches start at byte 256, and bytes 2 and 3 hold their number. The first stitch record has the control byte `84` in pyembroidery's account. There is no known signature.

## Versions and variants

None found. The [Barudan DAT](../b/barudan-dat-embroidery.md) has the same extension and is a different format, and so do the ones listed under related formats.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads, under the name Barudan; its writer is not finished |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.dat` as Barudan stitch data and as Sunstar |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Sunstar. The source of two readers is used here:

- [pyembroidery: `DatReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DatReader.py)
- [libembroidery: `format-dat.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dat.c)

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing, and the start pages of the [maker's site](http://web.archive.org/web/20161209043022/http://www.sunstar.co.kr:80/) of 2002 and 2016 name no program.

## Related formats

- [Barudan DAT embroidery](../b/barudan-dat-embroidery.md), [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md) and the old form of [Sierra Expanded](../s/sierra-expanded-embroidery.md): other formats with the ending `.dat`
- [Sunstar SST embroidery](../s/sunstar-sst-embroidery.md): another Sunstar file

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not read |
| 2 | 2 | number of stitches, low byte first |
| 4 | 252 | not read |
| 256 | 3 each | stitch records |

One record is the horizontal move, the vertical move and a control byte. In a move, the lowest 7 bits are the size and the top bit makes it negative. Moves are in tenths of a millimetre and count from the last position. pyembroidery turns the vertical axis over.

| Control byte | pyembroidery | libembroidery |
|---|---|---|
| `07` | stitch | stitch |
| `04` | move without a stitch | cut the thread |
| `80` | cut the thread | cut the thread |
| `87` | change of thread | stop, for a change of thread |
| `84` | first record, a stitch | cut the thread |
| 0 | end | cut the thread |
| `F8` | not known, so it ends the pattern | end |

For libembroidery every byte with bit 1 clear is a cut, and any other a stitch. It looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- libembroidery's name, Barudan, does not fit what pyembroidery and Embird say. pyembroidery reads both kinds and tells them apart.
- `.dat` is also a [knitting program for Shima Seiki machines](../s/shima-seiki-dat.md).

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `DatReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DatReader.py)
- [libembroidery: `format-dat.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dat.c)
