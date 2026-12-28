---
id: overflow-pmc
name: "Pure Mail Checker character"
also_known_as: []
kinds: ["raster"]
extensions: ["pmc"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=2001"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Pure Mail Checker character

A character for Pure Mail Checker, a desktop figure of the Japanese maker Overflow that looks for new mail. The file holds one picture, its outline, and 80 lines of text with voices.

## How to recognise it

There is no signature. The first number is the length after unpacking. The unpacked data start with 16 zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | has code that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, format notes on OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md): a written description, near the end, worked out from the program

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The maker's site refuses automated readers.

## Related formats

- [Overflow plain pictures](../o/overflow-plain-picture.md): the pictures of the visual novel engine

## Technical specification

The file starts with the length after unpacking (4 bytes, the low byte first). The rest is packed with LZSS as described at [Overflow CRGB picture](../o/overflow-crgb.md). The unpacked data:

| Offset | Size | Meaning |
|---|---|---|
| 0x0000 | 16 | 0 |
| 0x0010 | 256 | name in Shift-JIS |
| 0x0110 | 8 | place and length of the picture |
| 0x0118 | 8 | place and length of the mask |
| 0x0120 | 80 × 264 | lines: 256 bytes of text in Shift-JIS, then place and length of a voice |
| 0x53A0 | | picture, mask and voices |

The picture is 360 × 460 without packing: blue, green, red, with the bottom row first. The mask has one byte per pixel in the same order; any value but 0 belongs to the figure. The voices are complete WAV files.

## Open questions and notes

None recorded yet.

## Sources

- [VNTools-rs, format notes on OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md)
