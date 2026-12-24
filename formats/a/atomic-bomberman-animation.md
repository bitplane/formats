---
id: atomic-bomberman-animation
name: "Atomic Bomberman animation (ANI)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Interplay"]
first_released: "1997"
date_basis: "sourced limit: the year of the game"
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

# Atomic Bomberman animation (ANI)

Figures and movements in Atomic Bomberman, a game by Interplay for Windows. A file holds many small pictures and lists of steps.

## How to recognise it

`CHFILEANI ` with a space at the end

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ab_aniex](https://github.com/mmatyas/ab_aniex) (C++) | saves the pictures as TGA files; can't read the lists of steps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- ab_aniex: [`AniFile.cpp`](https://github.com/mmatyas/ab_aniex/blob/42651a5650f22b452142e23cc7f2ea5732311480/src/AniFile.cpp) and [`Bitmap.cpp`](https://github.com/mmatyas/ab_aniex/blob/42651a5650f22b452142e23cc7f2ea5732311480/src/Bitmap.cpp), source of a reader

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md): uses the same packing

## Technical specification

From the source of ab_aniex. Numbers have the low byte first.

The file begins with the 10 letters of the mark, the length of what follows after the next number (4 bytes), and a number (2 bytes). Then come blocks. Each has a name of 4 letters, the length of its data (4 bytes) and a number (2 bytes).

The block `FRAM` is one picture. It holds blocks again:

- `FNAM`: the name of the picture, with a zero at the end
- `CIMG`: the picture

**`CIMG`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of picture |
| 2 | 2 | not known |
| 4 | 4 | length of the next part with the palette: 24 without a palette, else 32 and the length of the palette |
| 8 | 4 | not known |
| 12 | 2, 2 | width and height |
| 16 | 2, 2 | x and y of the point that is placed on the screen |
| 20 | 2 | the clear colour |
| 22 | 2 | not known |

With a palette, 8 bytes that aren't known and the palette follow.

| Offset from here | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | packed length; 12 more than the packed pixels have |
| 8 | 4 | length after unpacking |
| 12 | | packed pixels |

| Kind | Picture |
|---|---|
| 4 | 16 bits for each pixel; the usual kind |
| 5 | 24 bits for each pixel |
| 10 | 16 colours, palette of 64 bytes |
| 11 | 256 colours, palette of 1024 bytes |

In kind 4 the pixels are packed as in a TGA file of type 10 with 16 bits, from the top row down.

## Open questions and notes

- ab_aniex was only made for kind 4 and warns that the others may fail.
- The blocks with the steps (`SEQ`) aren't described.

## Sources

- Date: <https://en.wikipedia.org/wiki/Atomic_Bomberman>
- [`AniFile.cpp`](https://github.com/mmatyas/ab_aniex/blob/42651a5650f22b452142e23cc7f2ea5732311480/src/AniFile.cpp)
- [`Bitmap.cpp`](https://github.com/mmatyas/ab_aniex/blob/42651a5650f22b452142e23cc7f2ea5732311480/src/Bitmap.cpp)
