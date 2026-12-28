---
id: abogado-kg
name: "Abogado Powers KG"
also_known_as: ["KG"]
kinds: ["raster"]
extensions: ["kg"]
mime_types: []
platforms: ["Windows"]
developers: ["Abogado Powers"]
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
needs: ["date", "samples", "documentation"]
---

# Abogado Powers KG

Pictures from visual novels by Abogado Powers, with a palette or in full colour, and with an optional mask. Each colour is packed by itself, with bits that guess the next byte from the one before.

## How to recognise it

`KG`, then a byte with 2 (GARbro also takes 0) and a byte with 1 for 256 colours or 2 for 24 bits.

## Versions and variants

| Bytes 2 and 3 | Meaning |
|---|---|
| `02 01`, `02 02` | palette or 24 bits; can have a mask |
| `00 01`, `00 02` | palette or 24 bits; no mask. Only GARbro takes these |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abogado/ImageKG.cs)
- [arc_unpacker, `kg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/abogado/kg_image_decoder.cc): the same layout, only for files with `02` in byte 2. It names the field at offset 20 as the size of the file, and tells of two pictures in one game whose mask data is garbage.

## Samples

None recorded yet.

## Original software

- [Pigeon Blood](https://archive.org/details/pigeon-2), Abogado Powers, 2002, two discs, for Windows
- [Pigeon Blood, DVD edition](https://archive.org/details/pigeon_202407), 2002, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `KG` |
| 2 | 1 | version |
| 3 | 1 | 1: palette; 2: 24 bits a pixel |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | not known |
| 12 | 4 | where the palette starts |
| 16 | 4 | where the pixels start |
| 20 | 4 | size of the file |
| 24 | 20 | not known |
| 44 | 4 | where the mask starts, or 0 |

The palette has 256 entries of 4 bytes: blue, green, red, one unused. The bottom row is stored first, so the row "below" in the picture is the one already read.

**Pixels:** one channel after the other: blue, green, red, or the palette number alone. All are read from one stream of bits, highest bit first. The mask is a channel of its own, at its own place.

A channel starts with its first two bytes, 8 bits each. Then:

- `0`: one byte. Next bit 1: the byte follows in 8 bits. Next bit 0: 3 bits choose one of eight guesses.
- `10`: copy from the pixel before
- `1100`: copy from the same place in the row read before this one
- `1101`: from that row, one to the right
- `1110`: from that row, one to the left
- `1111`: copy from two pixels before

After a copy code comes its length: 2 bits; if they are 0, 4 bits plus 3; if those 4 are 0, 8 bits; if 0, 16 bits; if 0, 32 bits.

The guesses are kept in a table: for each value of the byte before, the eight bytes that last followed it. It starts with 0 to 7 in each row. A byte that is used moves to the front of its row, and a new one pushes the last out. The three colours share one table; it is set back before the mask.

## Open questions and notes

- The pictures of Pigeon Blood are in archives such as `PIGEON/BACK.DSK` and `BUST.DSK`, each with a list `.PFT`. That they are KG pictures was not checked.
- A few files have a mask that can't be unpacked. Both readers then show the picture without it.

## Sources

- Date: no source
- [GARbro, `ImageKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abogado/ImageKG.cs)
- [arc_unpacker, `kg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/abogado/kg_image_decoder.cc)
