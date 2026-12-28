---
id: data-stitch-stx-embroidery
name: "Data Stitch STX embroidery"
also_known_as: ["STX", "Datastitch"]
kinds: ["vector"]
extensions: ["stx"]
mime_types: []
platforms: []
developers: ["Data Stitch"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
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

# Data Stitch STX embroidery

A pattern from the embroidery software of Data Stitch. It holds a small GIF picture, a list of threads with their names, and the stitches in the code of a Melco EXP file.

## How to recognise it

The file starts with `STX` and 4 characters that give the version.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads the stitches |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from the maker. The source of two readers is used here:

- [libembroidery: `format-stx.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-stx.c): the header, the threads and the stitches
- [pyembroidery: `StxReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/StxReader.py) and [`ExpReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ExpReader.py): the place of the stitches and their code

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker. Only articles came up. [Current Notes of May 1993](https://archive.org/details/current-notes-volume-13-number-4-may-1993) describes its STitchitizer, a system for embroidery designs with Atari computers, and an [Atari newsletter](https://archive.org/details/image-atari-newsletter-2003-08) says that the firm was in Dallas. Whether that system already wrote STX files is not known. The address data-stitch.com did not answer.

## Related formats

None known.

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `STX` |
| 3 | 4 | version, as text |
| 7 | 1 | not known |
| 8 | 4 | length of a palette |
| 12 | 4 | length of the picture; pyembroidery calls it the start of the colours |
| 16 | 4 | not known |
| 20 | 4 | place of the stitches in the file |
| 24 | 4 | not known |
| 28 | 4 | place of the thread list |
| 32 | 4 | number of stitches |
| 36 | 4 | number of colours |
| 40 | 8 | right, left, bottom and top edge, 2 bytes each |
| 48 | as given at 12 | picture, a GIF file |

After the picture comes a 2-byte number of threads and then the threads. A text here is a length byte and the characters.

| Size | Meaning |
|---|---|
| text | code of the thread |
| text | name of the colour |
| 3 | colour. libembroidery reads the bytes as red, blue, green |
| 1 | not known |
| text | name of the section |
| 12 | not known |
| 2 | number of smaller records that follow |
| each | 2 and 4 bytes not known, code, name, 4 bytes not known |

More fields follow that the reader skips. The stitches are pairs of signed bytes, the horizontal and the vertical move in tenths of a millimetre:

| Bytes | Meaning |
|---|---|
| `80 01` | change of thread; one more pair follows |
| `80 04` | move without a stitch, by the pair that follows |
| `80 02` | one more pair follows: a move without a stitch for libembroidery, a stitch for pyembroidery, which adds that it shouldn't happen |
| `80 80` | cut the thread; one more pair follows |
| any other | stitch |

libembroidery knows `80 01`, `80 02` and `80 A2`, and passes over the last one without knowing what it means.

## Open questions and notes

- The readers don't agree on the vertical move: up is positive in pyembroidery, down in libembroidery.
- The order red, blue, green would be unusual. libembroidery reads the three values but then doesn't use them, so a mistake there wouldn't have shown.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".STX (Datastitch)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [libembroidery: `format-stx.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-stx.c)
- [pyembroidery: `StxReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/StxReader.py)
- [`ExpReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ExpReader.py)
