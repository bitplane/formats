---
id: james-jmg
name: "JAMES JMG picture"
also_known_as: ["JMG"]
kinds: ["raster"]
extensions: ["jmg"]
mime_types: []
platforms: ["Windows"]
developers: ["Berserker"]
first_released: "<=1998"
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

# JAMES JMG picture

A Windows bitmap with its bits moved around, used by the visual novel engine JAMES. GARbro names the maker Berserker.

## How to recognise it

The first two bytes are D4 24 or B2 42 (hex).

## Versions and variants

Two kinds, by the first two bytes. They differ in how the bits are moved.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageJMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/James/ImageJMG.cs): both ways

## Samples

None recorded yet.

## Original software

- [Jain Juushinden Jevald](https://archive.org/details/cdrom-jevald), Berserker, 1997, for Windows; a game for adults, image of the CD

It is by the maker that GARbro names. It was not opened for this page, and it wasn't checked that it has this format.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

The file is a whole [BMP](../b/bmp.md) file. Every two bytes form a number, the low byte first, and each number is changed on its own:

- **D4 24:** turn the 16 bits left by 4 places to get the real number.
- **B2 42:** turn the order of the 16 bits around, so that bit 0 becomes bit 15.

In both cases the first two bytes become `BM`.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageJMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/James/ImageJMG.cs)
