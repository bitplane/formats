---
id: tajima-tbf-embroidery
name: "Tajima TBF embroidery"
also_known_as: ["TBF", "Tajima Binary Format"]
kinds: ["vector"]
extensions: ["tbf"]
mime_types: []
platforms: []
developers: ["Tajima"]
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

# Tajima TBF embroidery

A pattern for a Tajima embroidery machine that can be told which needle to use. It holds the colours of the threads and the order of the needles, which a [DST](../t/tajima-dst-embroidery.md) file doesn't.

## How to recognise it

No signature is known. The stitches start at byte 1536 and each record's third byte is one of `80`, `81`, `90`, `40`, `86` and `8F`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

libembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Tajima. One reader is used here:

- [pyembroidery: `TbfReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TbfReader.py)
- [Wilcom EmbroideryStudio: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm): the full name, and what it is for

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): Tajima's older format, without colours

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 131 | not read |
| 131 | 16 | name |
| 147 | 119 | not read |
| 266 | 256 | order of the needles, one byte for each change |
| 522 | 4 | not read |
| 526 | 5 each | colours: `45`, red, green, blue, `20`. The list ends at the first record that doesn't begin with `45` |
| 1536 | 3 each | stitch records |

One record is the horizontal move, the vertical move and a control byte. The moves are signed bytes in tenths of a millimetre and count from the last position. The reader turns the vertical axis over.

| Control byte | Meaning |
|---|---|
| `80` | stitch |
| `81` | take the next needle from the list; 0 in the list is a stop |
| `90` | move without a stitch; with both moves 0 it is a cut |
| `40` | stop |
| `86` | cut the thread |
| `8F` | end |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `TbfReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/TbfReader.py)
- [Wilcom EmbroideryStudio: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm)
