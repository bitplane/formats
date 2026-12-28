---
id: cooking-coach-pmb
name: "Cooking Coach picture (PMB, TTLP)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["extension", "developer", "date", "samples", "software that opens it", "specification"]
---

# Cooking Coach picture (PMB, TTLP)

Pictures of the game Cooking Coach for the Nintendo DS. The pixels and the palette are in separate files.

## How to recognise it

- The picture starts with a space and `PMB`, which is `BMP ` read backwards.
- The palette starts with `TTLP`, which is `PLTT` read backwards.

## Versions and variants

None recorded.

## What opens it

Nothing found.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth

## Samples

None recorded yet.

## Original software

- Cooking Coach, a game for the Nintendo DS. The pictures are in its folder `2d/bitmap`, the palettes in `2d/palette`.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual pictures of the console. Their palette part has the mark `TTLP` as well

## Technical specification

Numbers have the low byte first.

**Picture**

| Part | Size | Meaning |
|---|---|---|
| mark | 4 | ` PMB` |
| size | 4 | size of the packed pixels. It can be odd, and nothing is filled up |
| pixels | as given | the byte 0x10, the unpacked size in 3 bytes, then data packed with the LZSS method of the console |
| width | 2 | 256 |
| height | 2 | 192 |
| length | 4 | length of the name |
| name | as given | the palette file, for example `2d/palette/name`, without a zero byte at the end |

**Palette**. The mark is followed by the size in bytes (4 bytes) and colours of 2 bytes.

## Open questions and notes

- The size of the screen and the size of the palette suggest 1 byte for each pixel, but the description doesn't say it.
- Still to find: order of the pixels
- The game is probably the one sold as "My Healthy Cooking Coach". GBATEK gives only the short name, and nothing found so far proves it. My Healthy Cooking Coach is by Ubisoft and came out in North America on 23 June 2009

## Sources

- Date: no source
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
- [Wikipedia: list of Nintendo DS games, J to P](https://en.wikipedia.org/wiki/List_of_Nintendo_DS_games_%28J%E2%80%93P%29): My Healthy Cooking Coach
