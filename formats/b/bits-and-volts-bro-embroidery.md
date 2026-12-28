---
id: bits-and-volts-bro-embroidery
name: "Bits & Volts embroidery"
also_known_as: ["BRO"]
kinds: ["vector"]
extensions: ["bro"]
mime_types: []
platforms: []
developers: ["Bits & Volts"]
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

# Bits & Volts embroidery

A pattern for an embroidery machine from the maker Bits & Volts: a 256-byte header, and 2 bytes for most stitches.

## How to recognise it

The first byte is probably `55`. libembroidery doesn't test it, but that is its name for it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found nothing from the maker. The source of two readers is used here:

- [pyembroidery: `BroReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/BroReader.py)
- [libembroidery: `format-bro.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-bro.c)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, and the web too. The address bitsandvolts.com is for sale today.

## Related formats

None known.

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | probably `55` |
| 1 | 2 | not known |
| 3 | 8 | name |
| 11 | 6 | not known |
| 17 | 2 | number of bytes to the end |
| 19 | 237 | not read |
| 256 | 2 or 7 | stitch records |

A stitch is two signed bytes: the horizontal and the vertical move, in tenths of a millimetre from the last position. pyembroidery turns the vertical axis over.

A first byte of `80` begins a command. The second byte is skipped and the third is the command. Most commands then have two signed 2-byte moves.

| Command | pyembroidery | libembroidery |
|---|---|---|
| `00` | nothing, and no moves | a stitch with 2-byte moves |
| `02` | end | stop, with 2-byte moves |
| `03` | move without a stitch, with 2-byte moves | cut the thread, with 2-byte moves |
| `7E` | move without a stitch, with 2-byte moves | end |
| `E0` | end | a stitch with 2-byte moves |
| `E1` to `EF` | use needle 1 to 15, then a move with 2-byte moves | a stitch with 2-byte moves |

libembroidery looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- The readers don't agree on which command is the end.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".BRO (Bits & Volts)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `BroReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/BroReader.py)
- [libembroidery: `format-bro.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-bro.c)
