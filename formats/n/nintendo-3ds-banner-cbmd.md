---
id: nintendo-3ds-banner-cbmd
name: "Nintendo 3DS banner (CBMD)"
also_known_as: ["CTR Banner Model Data", "BNR"]
kinds: ["document, catalogue or container", "3D model or scene"]
extensions: ["bnr", "cbmd"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the console"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Nintendo 3DS banner (CBMD)

The moving picture that the home menu of the Nintendo 3DS shows for a program. The file is a small package with packed 3D scenes, one for all languages or one for each, and a sound.

## How to recognise it

The file starts with the letters `CBMD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [3dstool](https://github.com/dnasdw/3dstool/blob/e31a569b130d30eccd3f41ef5691cb2aca77e4f6/README.md) (free, MIT licence) | takes the banner apart into its scenes and its sound, and puts it together; since version 1.0.7 (January 2015) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [3dbrew, CBMD](https://www.3dbrew.org/wiki/CBMD): the layout
- [Kuriimu2, `Lz11Decoder.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/src/lib/Kompression/Decoder/Nintendo/Lz11Decoder.cs): the packing of the scenes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CGFX graphics container (Nintendo 3DS)](../n/nintendo-3ds-cgfx.md): the scenes in it

## Technical specification

Numbers have 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CBMD` |
| 0x04 | 4 | 0 |
| 0x08 | 4 | offset of the scene for all languages |
| 0x0C | 52 | offsets of 13 scenes for one language each, or 0 |
| 0x40 | 68 | probably filling |
| 0x84 | 4 | offset of the sound (BCWAV) |

The order of the 13: Europe with English, French, German, Italian, Spanish, Dutch, Portuguese and Russian; Japan; America with English, French, Spanish and Portuguese. Where the offset is 0, the console takes the scene for all.

Each scene is a CGFX file packed with LZ11. Unpacked it can have 0x80000 bytes at most in a program. The sound has two channels and lasts 3 seconds at most.

**LZ11:** the byte 0x11 and the unpacked size (3 bytes, low byte first). Then a byte with eight flags, highest bit first. A 0 is a plain byte. A 1 is a copy, and the high half h of its first byte tells its form:

| h | Bytes | Length | Distance |
|---|---|---|---|
| 0 | 3 | the next 8 bits + 0x11 | the last 12 bits + 1 |
| 1 | 4 | the next 16 bits + 0x111 | the last 12 bits + 1 |
| 2 to 15 | 2 | h + 1 | the last 12 bits + 1 |

The bits are taken from the high end. A distance of 1 is the byte before.

## Open questions and notes

- The description doesn't name the byte order of the offsets. Other files of the console have the low byte first.
- The file is stored as `banner` in the program's file system, without an ending.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- [3dbrew, CBMD](https://www.3dbrew.org/wiki/CBMD)
- [3dstool, readme](https://github.com/dnasdw/3dstool/blob/e31a569b130d30eccd3f41ef5691cb2aca77e4f6/README.md)
- [Kuriimu2, `Lz11Decoder.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/src/lib/Kompression/Decoder/Nintendo/Lz11Decoder.cs)
