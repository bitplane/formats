---
id: directxtk-spritefont
name: "DirectX Tool Kit SpriteFont"
also_known_as: ["SpriteFont"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spritefont"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples"]
---

# DirectX Tool Kit SpriteFont

Fonts for games written with Microsoft's DirectX Tool Kit. All letters are in one texture, with a list of where each stands. `MakeSpriteFont` makes the file from a Windows font or from a picture.

## How to recognise it

`DXTKfont`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DirectX Tool Kit](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Src/SpriteFont.cpp) (C++) | draws text with them |
| [MakeSpriteFont](https://github.com/microsoft/DirectXTK/wiki/MakeSpriteFont) (C#) | makes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DirectX Tool Kit: `SpriteFont.cpp`](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Src/SpriteFont.cpp) and [`SpriteFont.h`](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Inc/SpriteFont.h), source of the reader
- [Microsoft: MakeSpriteFont](https://github.com/microsoft/DirectXTK/wiki/MakeSpriteFont)

## Samples

None recorded yet.

## Original software

- [DirectX Tool Kit](https://github.com/microsoft/DirectXTK/wiki/MakeSpriteFont)

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the same texture formats in a file of their own

## Technical specification

From the source. Numbers have 4 bytes, the low one first.

| Size | Meaning |
|---|---|
| 8 | `DXTKfont` |
| 4 | number of characters |
| 32 each | characters |
| 4 | height of a line, a floating-point number |
| 4 | character to show for missing ones, or 0 |
| 4 | width of the texture |
| 4 | height |
| 4 | format, a number from Microsoft's list `DXGI_FORMAT` |
| 4 | bytes for each row |
| 4 | number of rows |
| | texture |

**A character:** its Unicode number, then left, top, right and bottom in the texture, and three floating-point numbers: x and y offset, and how much further the pen moves than the width of the letter.

If the texture is packed in blocks, the last two numbers count rows of blocks.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [DirectX Tool Kit: `SpriteFont.cpp`](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Src/SpriteFont.cpp)
- [`SpriteFont.h`](https://github.com/microsoft/DirectXTK/blob/4b9cc47668a2a441850327d123c57e9858e60814/Inc/SpriteFont.h)
- [Microsoft: MakeSpriteFont](https://github.com/microsoft/DirectXTK/wiki/MakeSpriteFont)
