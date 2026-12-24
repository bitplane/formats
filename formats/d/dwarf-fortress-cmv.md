---
id: dwarf-fortress-cmv
name: "Dwarf Fortress CMV"
also_known_as: ["CMV", "CCMV", "Curses movie"]
kinds: ["animation", "text or character art"]
extensions: ["cmv", "ccmv"]
mime_types: []
platforms: ["Windows", "Linux", "Mac OS X"]
developers: ["Bay 12 Games"]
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
needs: ["date", "samples", "official document"]
---

# Dwarf Fortress CMV

A recording of the screen of the game Dwarf Fortress. It stores the letters and colours of each picture, not pixels.

## How to recognise it

A number 10000 or 10001 at the start, then columns, rows and time.

## Versions and variants

- 10000: without sound
- 10001: with names of sounds
- `.ccmv`: the whole file packed once more with zlib

## What opens it

| Program | What it does |
|---|---|
| [df2014](https://github.com/BenLubar/df2014) | Go library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/DwarfCmv/SPEC.md): description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | version, 10000 or 10001 |
| 4 | 4 | columns c |
| 8 | 4 | rows r |
| 12 | 4 | time of a picture in 1/100 second. 0 means 2 |

**Version 10001** goes on with the number n of sounds (4), their names (50 bytes each, filled with 0), and 200 × 16 numbers (4 each) that tell which sounds start at a picture, −1 for none.

**Blocks** follow up to the end of the file: size (4) and data packed with zlib (RFC 1950). Unpacked, a block has up to 200 whole pictures.

**Picture:** c × r letters, then c × r colours, one byte each. Both go **column by column**: from top to bottom, then the next column. The letters are those of code page 437. In a colour, bits 0–2 are the front colour, 3–5 the back colour, and bit 6 makes the front one bright.

## Open questions and notes

- This rests on one description, which names a Go reader as its check. The number 10005 for files without sound is also mentioned there.

## Sources

- Date: no source
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/DwarfCmv/SPEC.md)
