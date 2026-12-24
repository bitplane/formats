---
id: theatrix-wmo
name: "WMO film (Theatrix)"
also_known_as: []
kinds: ["animation"]
extensions: ["wmo", "mov"]
mime_types: []
platforms: []
developers: ["Theatrix"]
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
needs: ["date", "platform", "samples", "original software"]
---

# WMO film (Theatrix)

Films of the program Big Science Comics. A frame is a rectangle packed in runs, laid over the last picture.

## How to recognise it

The file starts with `HEAD`, and `Ver1` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures (in grey) and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/wmo.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `HEAD` |
| 4 | 4 | size of the head from here on: 30 + 8 for each frame |
| 8 | 4 | `Ver1` |
| 12 | 4 | 0 |
| 16 | 14 | unknown |
| 30 | 2 | probably the bits of a sample |
| 32 | 2 | samples in a second |
| 34 | 4 | unknown |
| 38 | | for each frame: how long it lasts in 60ths of a second (1 byte) and 7 unknown bytes |

Then blocks follow, each with a name (4 bytes), the size of its data (4 bytes) and the data:

| Name | Data |
|---|---|
| `BMAP` | picture. With a size of 12 nothing changes |
| `WAVE` | sound: 16 bits with a sign, **low** byte first, one channel |
| `KEYF` | known by name only |

**BMAP.** Top, left, bottom and right edge of a rectangle (2 bytes each; bottom and right are the first row and column after it), 4 bytes with flags, and packed pixels. The field has 640 × 480 pixels with one byte each. If the second byte of the flags isn't 0, another `BMAP` for the same frame follows.

A byte n is read. Below 0x80, n + 1 plain pixels follow. From 0x80 on, the next byte is written 257 − n times. The pixels fill the rectangle row by row from the top, and a run can go on in the next row.

A palette hasn't been found in the file.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
