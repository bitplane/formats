---
id: fortron-fxy-embroidery
name: "Fortron FXY embroidery"
also_known_as: ["FXY", "F01"]
kinds: ["vector"]
extensions: ["fxy", "f01"]
mime_types: []
platforms: []
developers: ["Fortron"]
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

# Fortron FXY embroidery

Stitch data for Fortron embroidery machines. Embird gives the endings `.fxy` and `.f01` to `.f36`.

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

One search found no layout from Fortron. The source of two readers is used here:

- [pyembroidery: `FxyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/FxyReader.py), which uses the stitches of [`DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py)
- [libembroidery: `format-fxy.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-fxy.c)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Fortron". No site of the maker is known. A program by somebody else that knows the format, Embird, is there: [Embird Plus](https://archive.org/details/tucows_250854_Embird_Plus), 2002, for Windows. That this old version knows the format too is not proven.

## Related formats

- [DSZ embroidery](../d/dsz-embroidery.md): the same records after the header of a `.dst` file
- [Gold Thread embroidery](../g/gold-thread-gt-embroidery.md): close to it

## Technical specification

After 256 bytes of header, of unknown meaning, come the stitches, 3 bytes each:

| Byte | Meaning |
|---|---|
| 0 | vertical move, 0 to 255 |
| 1 | horizontal move, 0 to 255 |
| 2 | command |

Moves are in tenths of a millimetre, up and to the right. With bit 6 (`40`) of the command the horizontal move goes to the left, and with bit 5 (`20`) the vertical one goes down.

| Command | pyembroidery | libembroidery |
|---|---|---|
| lowest 5 bits are 0 | stitch | stitch |
| lowest 5 bits are 1 | move without a stitch | cut (bit 0) |
| `82` | stop | stop (bit 1) |
| `83` to `9A` | change to needle (command - `83`) / 2, rounded down | stop or cut, by bits 1 and 0; `91` is the end |
| `9B` | cut the thread | stop |
| anything else | end | |

## Open questions and notes

- The two readers disagree on `91`: a change of needle, or the end. Only a real file can settle it.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `FxyReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/FxyReader.py)
- [`DszReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/DszReader.py)
- [libembroidery: `format-fxy.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-fxy.c)
