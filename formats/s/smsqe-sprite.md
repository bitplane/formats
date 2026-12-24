---
id: smsqe-sprite
name: "SMSQ/E sprite"
also_known_as: ["QL sprite", "pointer environment sprite", "GD2 sprite"]
kinds: ["raster image", "icon or cursor"]
extensions: ["_spr", ".spr"]
mime_types: []
platforms: ["Sinclair QL", "SMSQ/E"]
developers: ["Tony Tebby", "Jonathan Oakley"]
first_released: "1985"
date_basis: "the copyright line of the pointer driver's sprite source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# SMSQ/E sprite

The mouse pointers and icons of the Sinclair QL's pointer environment and of its successor system SMSQ/E. A sprite can have a mask or, in later versions, transparency for each pixel, and can be animated.

## How to recognise it

No signature. The first byte is 1 or 2 and the second a colour mode. In a simple file the pattern address at offset 12 and the mask address at offset 16 lead to places inside the file.

## Versions and variants

| First two bytes | Colours |
|---|---|
| `01 00` | 4 colours of the QL's mode 4 |
| `01 01` | 8 colours of mode 8 |
| `02` and a mode | later screens, see below |

| Mode after `02` | Pixel |
|---|---|
| 0 | black and white, 1 bit |
| 4 | 4 colours, 2 bits |
| 7 | palette, 2 bits |
| 8 | 16 colours, 4 bits |
| 15 | palette, 4 bits |
| 16 | 256 colours, 8 bits |
| 31 | palette, 8 bits |
| 32 | 16 bits, 6 of them green |
| 33 | 16 bits, 5 for each colour |
| 64 | red, green, blue and an unused byte |

## What opens it

| Program | What it does |
|---|---|
| [SQRview](https://sinclairql.net/djw/graphics/index.html) | viewer for the QL by Bob Spelten; shows `_spr`, `_pic`, `_psa` and `_scr` files |
| [SMSQ/E Sprite Converter](https://www.kilgus.net/smsqe/sprite-converter/) | Windows program by Marcel Kilgus that writes sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qdos.pt](https://github.com/olifink/smsqe/blob/fc6d4d7fb4f6ae3082e82cb4b2319ebbdc3b602e/keys/qdos.pt), names for the header fields, in the SMSQ/E source
- [rle.asm](https://github.com/olifink/smsqe/blob/fc6d4d7fb4f6ae3082e82cb4b2319ebbdc3b602e/iod/con2/ptr/rle.asm), the unpacker of the same source
- [sprites1.txt, in sprites1.zip](https://www.sinclairql.net/djw/docs/formats/sprites1.zip): sprites explained by Marcel Kilgus
- [sprites2.txt, in sprites2.zip](https://www.sinclairql.net/djw/docs/formats/sprites2.zip): sprites explained by Wolfgang Lenerz

## Samples

None recorded yet.

## Original software

The pointer environment for the Sinclair QL, and SMSQ/E.

## Related formats

- [Sinclair QL screen](../s/sinclair-ql-screen.md): the pixels of modes 4 and 8

## Technical specification

Numbers have their high byte first. The addresses are 4 bytes and count from their own place in the file, not from its start; 0 means none.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | 1 for QL modes, 2 for later ones |
| 1 | 1 | colour mode |
| 2 | 1 | version, for sprites that change |
| 3 | 1 | flags |
| 4 | 2 | width in pixels |
| 6 | 2 | height in pixels |
| 8 | 2 | hot spot, x |
| 10 | 2 | hot spot, y |
| 12 | 4 | address of the pattern |
| 16 | 4 | address of the mask or the transparency |
| 20 | 4 | address of the next sprite |
| 24 | 4 | options, only if the flag is set |
| 28 | 4 | address of a block of sprites, only if the flag is set |

| Flag bit | Meaning |
|---|---|
| 2 | there is a sprite block |
| 3 | there are options |
| 5 | the mask is a transparency value for each pixel |
| 6 | the pattern is packed |
| 7 | the mask is packed |

**Pixels**: rows run from top to bottom, and each is filled up to a multiple of 4 bytes. In modes 4 and 8 the words are those of a [QL screen](../s/sinclair-ql-screen.md).

**Drawing**: the screen is cleared where the mask is set, then the pattern is combined with it by exclusive or. A pattern pixel outside the mask therefore inverts what is below it. Without a mask, SMSQ/E draws the sprite solid.

**Transparency**: with flag 5 set, one byte per pixel takes the place of the mask: 0 is not visible, 255 fully visible.

**Next sprite**: the same picture in another mode or size, or the next step of an animation. The system takes the one that suits the screen.

**Sprite block**: five addresses of sprites for a button: available, available with the pointer on it, selected, selected with the pointer on it, and not available.

**Packed data**: the letters `RLE1`, `RLE2` or `RLE4`, then the unpacked size in 4 bytes. The digit is the size of an item in bytes. A byte `n` below 128 is followed by `n + 1` items to copy; from 128 on, the next item is repeated `257 - n` times.

## Open questions and notes

The place of each colour inside a pixel of modes 16, 32 and 33 is not covered here.

## Sources

- [qdos.pt](https://github.com/olifink/smsqe/blob/fc6d4d7fb4f6ae3082e82cb4b2319ebbdc3b602e/keys/qdos.pt)
- [rle.asm](https://github.com/olifink/smsqe/blob/fc6d4d7fb4f6ae3082e82cb4b2319ebbdc3b602e/iod/con2/ptr/rle.asm)
- [sprites1.txt, in sprites1.zip](https://www.sinclairql.net/djw/docs/formats/sprites1.zip)
- [sprites2.txt, in sprites2.zip](https://www.sinclairql.net/djw/docs/formats/sprites2.zip)
