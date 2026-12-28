---
id: barudan-dat-embroidery
name: "Barudan DAT embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Barudan"]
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

# Barudan DAT embroidery

A pattern for a Barudan embroidery machine. It is only a list of 3-byte stitch records, without any header.

## How to recognise it

There is no header. pyembroidery reads through the file 3 bytes at a time; if bit 7 of the first byte of every record is set, it takes the file as Barudan's, and otherwise as [Sunstar's `.dat`](../s/sunstar-dat-embroidery.md).

## Versions and variants

None found. The [Sunstar DAT](../s/sunstar-dat-embroidery.md) has the same extension and is a different format, and so do the ones listed under related formats.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.dat` as Barudan stitch data and as Sunstar |

[libembroidery](https://github.com/Embroidermodder/libembroidery) has a reader for `.dat` that it calls Barudan. The layout in it is that of the Sunstar file.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Barudan. One reader is used here:

- [pyembroidery: `DatReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DatReader.py)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Barudan and had only manuals. The web was searched for the maker's software as well. The [software page of Barudan America](https://www.barudanamerica.com/software/) has no download, and www.barudan.com did not answer.

## Related formats

- [Barudan U01 embroidery](../b/barudan-u01-embroidery.md) and [Barudan DSB embroidery](../b/barudan-dsb-embroidery.md): the same records after a header
- [Sunstar DAT embroidery](../s/sunstar-dat-embroidery.md), [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md) and the old form of [Sierra Expanded](../s/sierra-expanded-embroidery.md): other formats with the ending `.dat`

## Technical specification

The file is a list of records from its first byte:

| Byte | Meaning |
|---|---|
| 0 | control; bit 7 is always set |
| 1 | vertical move, 0 to 255 |
| 2 | horizontal move, 0 to 255 |

Moves count from the last position, in tenths of a millimetre. Bit 5 of the control byte (`20`) makes the horizontal move negative, bit 6 (`40`) the vertical one. The lowest 5 bits are the command. They are the same as in the [`.u01` file](../b/barudan-u01-embroidery.md#technical-specification): 0 stitch, 1 move, 2 to 5 the same at another speed, 6 and 7 cut, 8 stop, 9 to `17` needle 1 to 15, `18` end.

## Open questions and notes

- With one reader and no header, there is nothing to check the layout against.
- `.dat` is also a [knitting program for Shima Seiki machines](../s/shima-seiki-dat.md).

## Sources

- Date: no source
- [libembroidery: `format-dat.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dat.c)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `DatReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DatReader.py)
