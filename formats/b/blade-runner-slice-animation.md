---
id: blade-runner-slice-animation
name: "Blade Runner slice animation"
also_known_as: ["Slice animation", "COREANIM.DAT", "HDFRAMES.DAT", "CDFRAMES.DAT"]
kinds: ["animation", "3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Blade Runner slice animation

The moving people of the adventure game Blade Runner by Westwood Studios (1997). A figure isn't made of triangles. It is a pile of thin level slices, and each slice holds outlines with a colour for every corner. The game draws one slice, or a part of one, for each row of the screen.

## How to recognise it

All the files begin with the same four bytes, F6 B6 57 34 (hexadecimal). It is a time: 29 October 1997.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`slice_animations.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/slice_animations.cpp) (files), [`slice_renderer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/slice_renderer.cpp) (drawing)

## Samples

- [Blade Runner, European edition](https://archive.org/details/blade-2_202512): `BASE/COREANIM.DAT` and `CD1/CDFRAMES.DAT` of 29 October 1997 in `BLADE1.iso` (not opened)

## Original software

- [Blade Runner, European edition](https://archive.org/details/blade-2_202512), Westwood Studios, November 1997, four discs, for Windows
- [Blade Runner](https://archive.org/details/bladeruncdrom), 1997

None of them was opened for this page.

## Related formats

- [Blade Runner pictures (IMG, SHP)](../b/blade-runner-graphics.md), [Blade Runner font (FON)](../b/blade-runner-font.md): other files of the same game

## Technical specification

Numbers have the low byte first. Numbers with a point have 4 bytes.

**`INDEX.DAT`**

| Size | Meaning |
|---|---|
| 4 | time stamp |
| 4 | size of a page in bytes |
| 4 | number of pages |
| 4 | number of palettes |
| 768 each | palettes: red, green and blue for 256 colours, with values from 0 to 31 |
| 4 | number of animations |
| 32 each | the animations |

An animation has the number of frames, the size of a frame in bytes, frames in a second (with a point), the way it moves in x, y and z (with a point), how far it turns (with a point), and its place.

**Pages:** `COREANIM.DAT`, `HDFRAMES.DAT` and the `CDFRAMES.DAT` files hold the pages. They have the time stamp, the number of pages in this file, and 4 bytes for each with its number (0xFFFFFFFF for none). The pages follow directly.

To find a frame, take the place of the animation + number of the frame × size of a frame. Divide by the size of a page: the result is the number of the page, and the rest is the place in it.

**Frame**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | scale for x (with a point) |
| 4 | 4 | scale for y |
| 8 | 4 | height of a slice |
| 12 | 4 | x to add |
| 16 | 4 | y to add |
| 20 | 4 | z of the lowest slice |
| 24 | 4 | number of the palette |
| 28 | 4 | number of slices |
| 32 | 4 each | place of each slice, from the start of the frame |

The first slice is the lowest one. A slice has the number of its outlines (4 bytes). Each outline has the number of its corners (4 bytes) and then 3 bytes for each corner: x, y and the number of a colour. The real place is the byte × scale + the number to add. z goes up.

To draw a slice, the game turns the corners as the figure stands and goes round the outline, beginning with the line from the last corner to the first. Where a line goes to the right on the screen, its pixels get the colour and the depth of the corner at its end. Lines that go to the left are at the back and aren't drawn.

## Open questions and notes

- This page rests on one reader, the one in ScummVM. It accepts only the one time stamp given above.

## Sources

- Date: <https://en.wikipedia.org/wiki/Blade_Runner_%281997_video_game%29>
- [`bladerunner.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/bladerunner.cpp), for the file names
- [`slice_animations.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/slice_animations.cpp)
- [`slice_renderer.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/bladerunner/slice_renderer.cpp)
