---
id: sarang-abc
name: "Sarang ABC picture"
also_known_as: ["ABC"]
kinds: ["raster"]
extensions: ["abc"]
mime_types: []
platforms: ["Windows"]
developers: ["Sarang"]
first_released: "<=2001"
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

# Sarang ABC picture

A BMP or [DDS](../d/directdraw-surface.md) picture packed with a kind of LZW, from Windows games of Sarang.

## How to recognise it

There is no signature. The first 4 bytes are the unpacked length. After them come `21 13` for a BMP or `22 11 0A 62` for a DDS file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageABC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Sarang/ImageABC.cs): the packing, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org have no copy of Rege: Saisei no Ubugoe (2001), the game that GARbro names, and the web archive's list for sarang.co.jp is empty.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | unpacked length, low byte first |
| 0x04 | | packed data |

The unpacked data are a whole BMP or DDS file.

**Codes.** Bits are used from the highest of each byte down.

- A 0 bit, then 8 bits: one plain byte.
- A 1 bit, then n bits: the string with the number 256 plus these bits.

At the start n is 1 and a limit is 2. Before each code, if the next free number minus 256 has reached the limit, the limit is doubled and n grows by 1. This happens once per code at most.

**Table.** The numbers 0 to 255 are the single bytes. The first free number is 256, the last is 4095.

After each code but the first, the table grows. Take the string of the code before and go through the bytes of the current string. Lengthen the string by one byte at a time. If the longer string is already known, go on from it. If not, it gets the next number. This stops when a string would be longer than 100 bytes. So one code can add many strings, not just one as in normal LZW.

When all numbers are used, the string that was not used for the longest time loses its number to the new one. If that is the very string to be lengthened, nothing more is added after this code.

**Order of use.** When a code is read, its string moves to the newest place. Then each of its shorter beginnings with at least 2 bytes does the same, the longest one first. A new string goes to the place just older than the string it lengthens. If it lengthens a single byte, it goes to the newest place.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageABC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Sarang/ImageABC.cs)
