---
id: mitsubishi-mit-embroidery
name: "Mitsubishi MIT embroidery"
also_known_as: ["MIT", "PLK"]
kinds: ["vector"]
extensions: ["mit"]
mime_types: []
platforms: []
developers: ["Mitsubishi"]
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

# Mitsubishi MIT embroidery

A pattern for a Mitsubishi sewing machine of the PLK series, with no header and only 2 bytes for each stitch.

## How to recognise it

Nothing fixed is known. The file has no header and an even length.

## Versions and variants

Embird's list has it as "Mitsubishi PLK". PLK is the name of Mitsubishi's series of sewing machines. No sign of a file with the ending `.plk` was found.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes, without the command bits |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Mitsubishi. The source of two readers is used here:

- [pyembroidery: `MitReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/MitReader.py)
- [libembroidery: `format-mit.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-mit.c)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched; no site of the maker with its embroidery programs was found.

## Related formats

None known.

## Technical specification

The file is a list of 2-byte records from its first byte: the horizontal move and the vertical move. Each byte is made up like this:

| Bits | Meaning |
|---|---|
| 0 to 4 | size of the move, 0 to 31 |
| 5 and 6 | half of a command |
| 7 | the move is negative |

Bits 5 and 6 of the first byte are the high half of the command and those of the second byte the low half. pyembroidery knows these commands:

| Command | Meaning |
|---|---|
| 0 | end |
| 4, 5, 7 | stitch |
| 8 | change of thread, if the record before it had command 7 |
| 12 | move without a stitch |

It takes any other command as a stitch. The moves count from the last position, and up is positive. In pyembroidery one step is 0.2 mm, in libembroidery 0.1 mm. libembroidery doesn't look at the commands and takes everything as a stitch. It leaves bits 5 and 6 in a move that isn't negative, which looks like a slip.

## Open questions and notes

- The readers don't agree on the size of a step.
- Embird gives these [limits](https://www.embird.net/manual/0300formats.htm): one thread, 80 × 40 mm. It keeps the colours in an [`.edr` file](../e/embird-edr-thread-colours.md).

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [pyembroidery: `MitReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/MitReader.py)
- [libembroidery: `format-mit.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-mit.c)
