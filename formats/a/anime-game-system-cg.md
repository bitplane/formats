---
id: anime-game-system-cg
name: "Anime Game System CG"
also_known_as: ["Ainos CG"]
kinds: ["raster", "animation"]
extensions: ["cg"]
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

# Anime Game System CG

Pictures from games with the Anime Game System. A file can hold only the part of a picture that changes, to be drawn over the one before.

## How to recognise it

No signature. The first byte is a kind below 32, then width and height follow in 2 bytes each. The reader takes a file only if they are from 1 to 4,096 and any edges lie inside the picture.

## Versions and variants

| Kind (first byte) | What differs |
|---|---|
| bit 4 set | colours in the data |
| bit 4 clear | palette of 128 colours |
| any of bits 0 to 2 set | only a part, with its edges |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture; [`ArcANI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AnimeGameSystem/ArcANI.cs) beside it reads animations made of such pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAinos.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AnimeGameSystem/ImageAinos.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Eye's Only and In Series, two games that GARbro names.

## Related formats

None known.

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind |
| 1 | 2 | width |
| 3 | 2 | height |
| 5 | 8 | left, top, right and lower edge of the part, 2 bytes each; only if one of the lowest 3 bits of the kind is set |

Then comes a palette of 128 entries of 3 bytes (blue, green, red), if bit 4 of the kind is clear, and the pixels. Only the part between the edges is stored, row by row from the top. Pixels that nothing was written to are green in GARbro, or come from the picture before.

**Bytes below 128:** the high half chooses a pixel nearby and the low half is a number of pixels to copy. If the low half is 0, the next byte plus 15 is the number; if that byte is 255, further bytes are added until one is not 255.

| High half | Copy from |
|---|---|
| 0 | nowhere: leave the pixels as they are |
| 1 | the pixel before |
| 2, 3, 4, 5, 6, 7 | the row above, at -3, -2, -1, 0, 1 and 2 |

**Bytes from 128, with a palette:** the low 7 bits are the colour.

**Bytes from 128, without a palette**

- `11bbggrr`: the pixel before, with 2 added or taken away from each colour. Two bits each: 0 is -2, 1 is 0, 2 is +2, 3 is +4.
- `10xxxxxx` and two more bytes: a new pixel. Blue has its upper bits in the low 6 bits of the first byte and one bit in the lowest bit of the second. Green is the second byte without its lowest bit. Red is the third byte. The lowest bit of blue and green is lost.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageAinos.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AnimeGameSystem/ImageAinos.cs)
