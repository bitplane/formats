---
id: eltac-exy-embroidery
name: "Eltac EXY embroidery"
also_known_as: ["EXY", "E01"]
kinds: ["vector"]
extensions: ["exy", "e01"]
mime_types: []
platforms: []
developers: ["Eltac"]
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

# Eltac EXY embroidery

Stitch data for Eltac embroidery machines. Embird gives the endings `.exy` and `.e01` to `.e36`.

## How to recognise it

The readers don't check anything at the start. The first 256 bytes are a header that both skip.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Eltac. The source of two readers is used here:

- [pyembroidery: `ExyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ExyReader.py), which uses the stitches of [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-exy.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-exy.c)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Eltac and nothing was found. No site of the maker is known.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): the same stitches after a longer header
- [Wilcom T01 embroidery](../w/wilcom-t01-embroidery.md): the same stitches without a header; its page has the table of the bits

## Technical specification

After 256 bytes of header, of unknown meaning, come the stitches: 3 bytes each, with the moves made up of 1, 3, 9, 27 and 81 tenths of a millimetre. The bits are those of a Tajima `.dst` file; the table is on [Wilcom T01 embroidery](../w/wilcom-t01-embroidery.md).

The commands, in the third byte:

| Value | Meaning |
|---|---|
| `F3` | end |
| bits 7 and 6 set | change of thread |
| bit 7 set | move without a stitch; a cut for libembroidery |
| bit 6 set | a stop for libembroidery; the start or end of sequins for pyembroidery |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `ExyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ExyReader.py)
- [`DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DstReader.py)
- [libembroidery: `format-exy.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-exy.c)
