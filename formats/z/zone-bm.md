---
id: zone-bm
name: "Zone BM_ picture"
also_known_as: ["BM_"]
kinds: ["raster"]
extensions: ["bm_"]
mime_types: []
platforms: ["Windows"]
developers: ["Zone"]
first_released: "<=1999"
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

# Zone BM_ picture

A picture with 256 colours, plain or in runs, from Windows games of the maker Zone.

## How to recognise it

There is no signature. The first 4 bytes are 0 or 1. GARbro goes by the ending `.bm_` too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBM_.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zone/ImageBM_.cs): the whole format
- [GARbro, `ArcPKD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zone/ArcPKD.cs): the archive of this maker, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Guren, the game that GARbro names, and for the maker.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x000 | 4 | 1 = packed, 0 = plain |
| 0x004 | 4 | width |
| 0x008 | 4 | height |
| 0x00C | 12 | not known |
| 0x018 | 1024 | 256 colours: blue, green, red, one unused byte |
| 0x418 | 1 | the run code |
| 0x419 | 11 | not known |
| 0x424 | | pixels |

**Plain pixels.** The bottom row comes first, without padding.

**Packed pixels.** Here the top row comes first. Every byte but the run code is one pixel. After the run code:

1. Read a byte. If it is 0, the pixel is the run code itself, and this is finished.
2. Set the count to 0. As long as the byte is 1, add 256 to the count and read the next byte.
3. Add the byte to the count. If it isn't 0, skip one byte.
4. Read the colour. It is repeated as often as the count says.

## Open questions and notes

- What the skipped byte holds isn't known.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageBM_.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zone/ImageBM_.cs)
- [GARbro, `ArcPKD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Zone/ArcPKD.cs)
