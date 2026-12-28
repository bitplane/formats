---
id: nintendo-ds-nsbtx
name: "Nintendo DS textures (NSBTX)"
also_known_as: ["BTX0"]
kinds: ["texture"]
extensions: ["nsbtx"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: "<=2004"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Nintendo DS textures (NSBTX)

Textures and palettes for 3D models on the Nintendo DS. One file holds many of both, each with a name. The same block can also sit inside a model file (`.nsbmd`).

## How to recognise it

The file starts with `BTX0`, then the bytes FF FE.

## Versions and variants

| Number | Kind | Bits for a pixel |
|---|---|---|
| 1 | 32 colours with 8 steps of opacity | 8 |
| 2 | 4 colours | 2 |
| 3 | 16 colours | 4 |
| 4 | 256 colours | 8 |
| 5 | compressed blocks of 4x4 pixels | 3 |
| 6 | 8 colours with 32 steps of opacity | 8 |
| 7 | colours without a palette | 16 |

## What opens it

| Program | What it does |
|---|---|
| [apicula](https://github.com/scurest/apicula) | shows and converts models and textures of the Nintendo DS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GBATEK](https://problemkaputt.de/gbatek.htm), "DS Files - 3D Video BTX0" and "DS 3D Texture Formats"
- apicula, [`tex.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nitro/tex.rs), [`info_block.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nitro/info_block.rs) and [`decode_texture.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nds/decode_texture.rs)

## Samples

None recorded yet.

## Original software

Nintendo's kits for makers of games. Which part of them writes the files was not checked:

- [Nitro SDK](https://archive.org/details/nitro-sdk), with version 3.0 of January 2006
- [Nintendo DS SDK](https://archive.org/details/NintendoDSSDK)
- [Nitro SDK, documents](https://archive.org/details/nitro-sdk-docs)

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): flat graphics of the same console
- [Nintendo DS bare graphics files (NTFT, NBFC, NBFS)](../n/nintendo-ds-ntft.md): the same pixel forms without a head

## Technical specification

Numbers have the low byte first.

**Head**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `BTX0` |
| 0x04 | 2 | 0xFEFF |
| 0x06 | 2 | version, 1 |
| 0x08 | 4 | size of the file |
| 0x0C | 2 | size of the head without the place that follows, 16 |
| 0x0E | 2 | number of blocks, 1 |
| 0x10 | 4 | place of the block `TEX0` |

**Block `TEX0`.** All places count from its start.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `TEX0` |
| 0x04 | 4 | size of the block |
| 0x0C | 2 | size of the pixels ÷ 8 |
| 0x0E | 2 | place of the list of textures |
| 0x14 | 4 | place of the pixels |
| 0x1C | 2 | size of the compressed pixels, see the notes |
| 0x1E | 2 | place of the same list of textures again |
| 0x24 | 4 | place of the compressed pixels |
| 0x28 | 4 | place of the numbers that go with them |
| 0x30 | 2 | size of the palettes ÷ 8 |
| 0x34 | 4 | place of the list of palettes |
| 0x38 | 4 | place of the palettes |

**A list.** The byte 0, a byte with the number N of entries, 2 bytes for the size of the list, then 8 bytes and 4 × N bytes that a reader can skip. After that come the size of an entry (2 bytes), the size of the part with the entries (2), the N entries, and N names of 16 bytes.

**Entry of a texture, 8 bytes.** The first 4 are the value for a register of the console:

| Bits | Meaning |
|---|---|
| 0 to 15 | place of the pixels ÷ 8 |
| 20 to 22 | width is 8 shifted left by this |
| 23 to 25 | height is 8 shifted left by this |
| 26 to 28 | kind, see the table above |
| 29 | 1 if colour 0 is clear |

The other 4 bytes repeat the width (bits 0 to 10) and the height (bits 11 to 21).

**Entry of a palette, 4 bytes.** The first 2 are the place of the palette ÷ 8. Its length isn't given. Nothing says which palette goes with which texture either, though the names are often alike; the model knows.

**Colours** have 2 bytes: red in the lowest 5 bits, then 5 bits of green and 5 of blue. In kind 7 the highest bit is 1 for a solid pixel and 0 for a clear one.

**Pixels** go row by row from the top. In kinds 2 and 3 the pixel on the left is in the lowest bits. In kind 1 the lower 5 bits are the colour and the upper 3 the opacity. In kind 6 the lower 3 bits are the colour and the upper 5 the opacity.

**Kind 5.** Each block of 4x4 pixels has 4 bytes with 2 bits for each pixel, the lowest bits first, from the top left. A second part has 2 bytes for the same block, so its place is half that of the first. Their lower 14 bits × 4 are added to the place of the palette. The upper 2 bits say what the pixel values mean:

| Mode | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0 | colour 0 | colour 1 | colour 2 | clear |
| 1 | colour 0 | colour 1 | half of each | clear |
| 2 | colour 0 | colour 1 | colour 2 | colour 3 |
| 3 | colour 0 | colour 1 | 5/8 of colour 0 and 3/8 of colour 1 | 3/8 of colour 0 and 5/8 of colour 1 |

## Open questions and notes

- GBATEK's list of fields says that the number at 0x1C is the size ÷ 12. Its plan of the block, and apicula's name for the field, have it as ÷ 8, with the second part half as long.

## Sources

- Maker: [NitroSDK at archive.org](https://archive.org/details/nitro-sdk)
- Date: <https://en.wikipedia.org/wiki/Nintendo_DS>
- [GBATEK](https://problemkaputt.de/gbatek.htm)
- [`tex.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nitro/tex.rs)
- [`info_block.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nitro/info_block.rs)
- [`decode_texture.rs`](https://github.com/scurest/apicula/blob/3d4e91e14045392a49c89e86dab8cb936225588c/src/nds/decode_texture.rs)
