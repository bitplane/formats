---
id: brother-phc-embroidery
name: "Brother PHC embroidery"
also_known_as: ["PHC", "Brother ULT"]
kinds: ["vector"]
extensions: ["phc"]
mime_types: []
platforms: []
developers: ["Brother"]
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
needs: ["date", "samples", "documentation"]
---

# Brother PHC embroidery

A pattern for a Brother embroidery machine: the colours of the threads by number, small one-colour pictures of the design, and stitches in Brother's PEC code.

## How to recognise it

Neither reader checks the start of the file.

## Versions and variants

Brother's `.phb` goes with it: Embird calls both "Brother ULT". Its header is different; see [Brother PHB embroidery](../b/brother-phb-embroidery.md).

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads, with the small pictures |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Brother. The source of two readers is used here:

- [pyembroidery: `PhcReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PhcReader.py) and [`PecReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PecReader.py)
- [libembroidery: `format-phc.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-phc.c)

## Samples

None recorded yet.

## Original software

- [Design Database Transfer](https://support.brother.com/g/s/hf/pcapp_info/ddt/en/index.html?app=0), Brother's program for Windows 8.1 to 11, which shows these files and sends them to a machine. The page has a button for the installer; its address refuses automated readers
- [PE-DESIGN 10.21](https://archive.org/details/pe-design-10.21), Brother's program for making designs, for Windows
- [PE-DESIGN 11](https://archive.org/details/pe-design-11), for Windows
- The [manual of PE-DESIGN 7](https://archive.org/details/manuallib-id-2652182) says that the program reads `.phc` and can't write it

None of them was opened for this page.

## Related formats

- [Brother PHB embroidery](../b/brother-phb-embroidery.md): the other "ULT" format
- [Brother PHX embroidery](../b/brother-phx-embroidery.md): a close relative, with its colours as red, green and blue
- [Brother / Embrid PES](../b/brother-embrid-pes.md): Brother's main format, with the same stitch code

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 43 | 1 | length to add to the number at 48 |
| 48 | 2 | with the byte at 43 added, the place where the way to the stitches starts |
| 74 | 1 | height of the small pictures |
| 76 | 1 | bytes in a row of the small pictures |
| 77 | 2 | number of colours |
| 79 | 1 each | colours, as numbers in Brother's list of threads |
| then | | small pictures, one bit for each pixel; pyembroidery reads one for each colour |

This is pyembroidery's reading. libembroidery takes the 2-byte number from offset 44, not 48, and leaves the small pictures out.

From the place that 43 and 48 give:

1. Read 2 bytes and skip that many.
2. Read 4 bytes and skip that many, then 10 more.
3. Here is one byte with the number of colours again. After it, skip that many bytes and 29 more. Then the stitches start.

What the parts passed over hold isn't known. The thread numbers and the stitch code are those of the PEC part of a PES file, as on [Brother PHB embroidery](../b/brother-phb-embroidery.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `PhcReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PhcReader.py)
- [`PecReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PecReader.py)
- [libembroidery: `format-phc.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-phc.c)
