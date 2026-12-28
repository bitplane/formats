---
id: ctff-ctf
name: "CTFF picture (CTF)"
also_known_as: ["CTF"]
kinds: ["raster"]
extensions: ["ctf"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# CTFF picture (CTF)

A picture with 24 bits per pixel, with or without opacity, from Windows visual novels of a maker that GARbro calls "Unknown". The colours are stored apart and packed twice.

## How to recognise it

The file starts with `CTFF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCTF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Unknown/ImageCTF.cs): the whole format

## Samples

None recorded yet.

## Original software

The maker is not known, so there was no program to look for.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CTFF` |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x0C | 4 | unpacked length |
| 0x10 | 4 | place of the red values in the unpacked data |
| 0x14 | 4 | place of the green values |
| 0x18 | 4 | place of the blue values |
| 0x1C | 4 | place of the opacity, 0 = none |
| 0x20 | 1 | bits per pixel, always 24 |
| 0x22 | 1 | FF hex if the data are packed |
| 0x48 | | packed data |

The other bytes aren't known.

**First step.** LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Second step.** The result starts with 24 bytes. Byte 5 of them is a limit L, the others aren't known. Then come the values. As long as fewer than L equal bytes follow each other, they stand for themselves. After L equal bytes one more byte n follows:

- n up to 7F hex: the value is repeated n more times.
- n above that: another byte m follows. The value is repeated (n − 80 hex) × 256 + m + 128 more times.

After such a run the count starts anew.

Each colour has one byte per pixel, the top row first, without padding.

## Open questions and notes

- GARbro always unpacks and doesn't look at the byte at 0x22. How plain data look isn't known.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageCTF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Unknown/ImageCTF.cs)
