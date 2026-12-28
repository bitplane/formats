---
id: compile-heart-tid
name: "TID texture (Hyperdimension Neptunia)"
also_known_as: []
kinds: ["texture"]
extensions: ["tid"]
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita", "Windows"]
developers: ["Compile Heart", "Idea Factory", "Felistella"]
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
needs: ["date", "samples"]
---

# TID texture (Hyperdimension Neptunia)

The textures of the Hyperdimension Neptunia games on the PlayStation 3, the PlayStation Vita and the PC. A byte after the signature says how the rest is stored: byte order, order of the colours and order of the pixels.

## How to recognise it

Begins with the text `TID`. The fourth byte is not a letter but a set of bits, such as 0x80, 0x90, 0x91 or 0x94.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TID.cs) (Windows) | converts to PNG |
| [Planeptune Studio](https://github.com/Frenodin/planeptune-studio) (Windows) | shows and replaces the textures as part of an editor for the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Planeptune Studio, `console_tid.py`](https://github.com/Frenodin/planeptune-studio/blob/d16baa8005f25d2a8e95132fcf455edc8c473a6e/editor/console_tid.py) and [`rebirth_tid.py`](https://github.com/Frenodin/planeptune-studio/blob/d16baa8005f25d2a8e95132fcf455edc8c473a6e/editor/rebirth_tid.py): two readers that check every size
- [Scarlet, `TID.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TID.cs): an older reader. It calls itself unfinished, but it also takes pictures with a palette

## Samples

None recorded yet.

## Original software

- [Hyperdimension Neptunia, American edition](https://archive.org/details/hyperdimension-neptunia-blus-30701), 2011, for the PlayStation 3. Whether it holds textures of this kind was not checked
- [Hyperdimension Neptunia Re;Birth1, American edition](https://archive.org/details/hyperdimension-neptunia-re-birth-1-usa-psvita), for the PlayStation Vita

None of them was opened for this page.

## Related formats

- [TEX_VITA texture (Seven Pirates)](../f/felistella-tex-vita.md): a later texture by one of the studios

## Technical specification

The fourth byte:

| Bit | Meaning |
|---|---|
| 0x01 | numbers have the high byte first (PlayStation 3) |
| 0x02 | the four bytes of a pixel are alpha, red, green, blue. Without the bit they are red, green, blue, alpha |
| 0x04 | the pixels or blocks are in a mixed order |
| 0x80 | the long header with a name of 32 bytes. Without the bit the name has 16 bytes, and all that follows it is 16 bytes earlier |

The meaning of the other bits isn't known. This is the long header:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 3 | `TID` |
| 0x03 | 1 | the bits above |
| 0x04 | 4 | size of the file. Some files have only 128 here |
| 0x08 | 4 | where the picture data begins, mostly 128 |
| 0x0C | 4 | number of pictures, 1 |
| 0x10 | 16 | not known |
| 0x20 | 32 | name |
| 0x40 | 4 | size of a header |
| 0x44 | 4 | width |
| 0x48 | 4 | height |
| 0x4C | 4 | bits for a pixel: 32, 8 with a palette, 0 for compressed blocks |
| 0x50 | 2 | 1 |
| 0x52 | 2 | number of mipmaps |
| 0x54 | 4 | size of the palette |
| 0x58 | 4 | size of the picture data |
| 0x5C | 4 | where the picture data begins, again |
| 0x60 | 4 | not known |
| 0x64 | 4 | `DXT1`, `DXT3`, `DXT5` or zero. With the high byte first the four letters are turned round |

A palette comes straight after the header, and its colours have the byte order of the pixels.

In the mixed order the picture is cut into squares as large as its shorter side. For compressed pictures the unit is a block of 4 × 4 pixels, and the place inside the square is made by mixing the bits of x and y, with y in the lowest bit. On the PlayStation 3, pictures of 32 bits have x in the lowest bit.

Some files have more mipmaps than the header says. Square pictures of 32 bits can also be the six sides of a cube.

## Open questions and notes

- Scarlet takes bit 0x04 for "compressed" and thinks bit 0x10 may turn the picture upside down. Planeptune Studio reads compressed pictures without 0x04 too, in plain order, and doesn't turn anything.

## Sources

- Date: no source
- [Planeptune Studio, `console_tid.py`](https://github.com/Frenodin/planeptune-studio/blob/d16baa8005f25d2a8e95132fcf455edc8c473a6e/editor/console_tid.py)
- [`rebirth_tid.py`](https://github.com/Frenodin/planeptune-studio/blob/d16baa8005f25d2a8e95132fcf455edc8c473a6e/editor/rebirth_tid.py)
- [Scarlet, `TID.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TID.cs)
