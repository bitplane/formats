---
id: lazpaint
name: "LazPaint"
also_known_as: ["LZP"]
kinds: ["raster"]
extensions: ["lzp"]
mime_types: []
platforms: []
developers: []
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: "LazPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# LazPaint

The layered picture file of LazPaint, a free painting program.

## How to recognise it

LZP files start with ASCII "`LazPaint`", followed by `0x00 0x00 0x00 0x00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old files | not found | No header; just one compressed picture | [LZP format](https://wiki.freepascal.org/LazPaint_LZP_Format) |
| Current | not found | Header, small preview, finished picture, layers | [LZP format](https://wiki.freepascal.org/LazPaint_LZP_Format) |

## What opens it

| Program | What it does |
|---|---|
| LazPaint | reads and writes, layers included |

The finished picture is there so that other programs can show the file without reading layers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lazarus and Free Pascal wiki: LazPaint LZP Format](http://wiki.freepascal.org/LazPaint_LZP_Format)

### More links

- [LazPaint SourceForge page](http://sourceforge.net/projects/lazpaint/)
- [LazPaint Facebook page](https://www.facebook.com/LazPaint)
- [LazPaint blog](http://lazpaint.blogspot.com/)
- [Lazarus and Free Pascal wiki: LazPaint](http://wiki.freepascal.org/LazPaint)
- [LazPaint](https://en.wikipedia.org/wiki/LazPaint)

## Samples

None recorded yet.

## Original software

- [LazPaint](https://lazpaint.github.io), free, for Windows, Mac and Linux. It writes the format.

## Related formats

- [PNG](../p/png.md): used for the preview

## Technical specification

From the project's own description. Little-endian, 32-bit numbers:

| Offset | Field |
|---|---|
| 0 | `LazPaint` and four zero bytes |
| 12 | header size, 48 or more |
| 16, 20 | width, height |
| 24 | number of layers |
| 28 | where the finished picture starts |
| 36 | compression: 1 "ZStream", 2 run lengths; add 256 if there is a PNG preview |
| 44 | where the layers start, or 0 |

The PNG preview comes right after the header.

### Packed picture with run lengths

From BGRABitmap's source ([`bgralzpcommon.pas`](https://github.com/bgrabitmap/bgrabitmap/blob/9fcf69f23580f843689752fbcc85ab0720c9632b/bgrabitmap/bgralzpcommon.pas) and [`bgrareadlzp.pas`](https://github.com/bgrabitmap/bgrabitmap/blob/9fcf69f23580f843689752fbcc85ab0720c9632b/bgrabitmap/bgrareadlzp.pas)). A picture has its width, height and the length of its name (4 bytes each), the name, and a byte of flags: 1 green is the same as red, 2 blue is the same as red, 4 blue is the same as green, 8 no transparency, 16 palette.

Then come the packed channels, each with its length in front (4 bytes): transparency, red, green, blue. Those that the flags make needless are left out. Pixels with transparency 0 are not in the colour channels at all. With a palette there are 256 red values, then green, then blue, packed in the same way, and at last one channel with the numbers of the colours.

| Code (hexadecimal) | Meaning |
| --- | --- |
| `00` | a count (2 bytes, high byte first), then the value to repeat |
| `01` to `3F` | repeat the next byte as many times as the code says |
| `40` | next byte + 64 is the count, then the value to repeat |
| `41` to `5F` | code − `40` groups of 5 bytes: one with four counts minus 1 (2 bits each, the lowest first), then the four values |
| `60` to `6F` | 1 to 16 times the value 0 |
| `70` to `7F` | 1 to 16 times the value 255 |
| `80` | repeat the next byte with the last count of `00` |
| `81` | next byte + 64 plain bytes follow |
| `82` to `BF` | code − `80` plain bytes follow |
| `C0` | repeat the next byte with the last count of `40` |
| `C3` to `DF` | one plain byte, then code − `C0` − 1 small steps |
| `E0` | the end |
| `E2` to `FE` | code − `E0` small steps |
| `FF` | ignored |

A small step has 4 bits, the high half of a byte first. The new value is the last value of this kind plus the step minus 8; it starts at `80`. If the number of steps is odd, the last half-byte is not used.

### Packed picture with "ZStream"

A picture has width, height, length of the name, the name, then the left, top, right and bottom edge of the used part, the order of the rows (0 top first, 1 bottom first) and the number of packed pieces, 4 bytes each. Each piece has its length in front and is packed with zlib. Unpacked, it begins with the number of its data bytes (4). The pixels have 4 bytes: blue, green, red and transparency. Old files without a header hold just this.

### Layers

The layer block starts with `TBGRALayeredBitmap`. Each layer has a position, opacity, blend mode and its own picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LazPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LazPaint), CC0
- <https://github.com/bgrabitmap/lazpaint>
- <https://wiki.freepascal.org/LazPaint_LZP_Format>
- <https://github.com/bgrabitmap/lazpaint/blob/403763550f910cd60d13825820808a5731434e0f/README.md>
