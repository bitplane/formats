---
id: ags32i-gss
name: "AGS32i GSS bitmap"
also_known_as: ["GSS"]
kinds: ["raster"]
extensions: ["gss"]
mime_types: []
platforms: ["Windows"]
developers: ["AGS32i"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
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

# AGS32i GSS bitmap

A Windows bitmap that is packed with zlib and then encrypted, used by the visual novel engine AGS32i.

## How to recognise it

Nothing can be seen from outside: the first four bytes are the encrypted form of `GSS` and a zero. GARbro goes by the ending `.gss` and tests the result of the decryption.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; no key is needed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGSS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ags32i/ImageGSS.cs): encryption, header and pixels

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "AGS32i", China Chaime and Fukushuu no Ori. The address of the maker's site was not found.

## Related formats

- [BMP](../b/bmp.md): the header inside is that of a bitmap

## Technical specification

All numbers have the low byte first.

**Encryption.** The file is read as words of 4 bytes, counted from 0. Word i is XORed with (key + i ÷ 31, rounded down), turned to the left by (i mod 31) bits. The first word is always `GSS` and a zero, so the first four bytes of the file, XORed with it, give the key.

**After decryption:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GSS` and a zero |
| 4 | 4 | unpacked length |
| 8 | | zlib stream |

The unpacked data are a bitmap without the first 14 bytes of a BMP file: the header (length in the first 4 bytes, width at 4, height at 8, bits per pixel at 0x0E), then the pixels. The bottom row comes first. GARbro reads 24 and 32 bits per pixel, and takes the rows without padding.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGSS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ags32i/ImageGSS.cs)
