---
id: spline-font-database
name: "Spline Font Database (SFD)"
also_known_as: ["SFD", "FontForge font"]
kinds: ["vector", "raster", "game graphics, sprite or bitmap font"]
extensions: ["sfd"]
mime_types: ["application/vnd.font-fontforge-sfd"]
platforms: ["any"]
developers: ["FontForge"]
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

# Spline Font Database (SFD)

The working files of the font editor FontForge. They are text. After general lines about the font come the letters with their outlines, and after them, if there are any, bitmap fonts of single sizes. Pictures that serve as a pattern to draw over are kept too.

## How to recognise it

`SplineFontDB:` and a version, such as `3.0`, in the first line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FontForge](https://fontforge.org/) | the font editor that made the format; reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FontForge: Spline Font Database](https://fontforge.org/docs/techref/sfdformat.html), by the maker. It says of itself that it is often out of date.
- [FontForge: `sfd.cpp`](https://github.com/fontforge/fontforge/blob/99dcbc3e07f7eb29f6211ba0e837a8bcd1f39e2d/fontforge/sfd.cpp), the reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the model for the text form
- [OpenType and TrueType font](../o/opentype-font.md): what is usually made from such a file

## Technical specification

Lines have a keyword, a colon and values. In each section the order hardly matters.

**General lines.** `Ascent` and `Descent` together are the height of the font in units. `LayerCount` is the number of layers, and each `Layer` line has a number, 1 for quadratic or 0 for cubic curves, a name, and 1 for a background layer. `BeginChars` has the number of places in the code table and the number of letters.

**Letters.** Each stands between `StartChar: name` and `EndChar`.

- `Encoding`: place in the code table, Unicode, number of the letter
- `Width`: step to the next letter
- `HStem`, `VStem`, `DStem2`: stems, as hints for small sizes
- `Fore`, `Back` or `Layer: n`: the layer for all that follows

Outlines stand between `SplineSet` and `EndSplineSet`. The numbers come before the command, and y goes up:

| Line | Meaning |
|---|---|
| `x y m flags` | start of a contour |
| `x y l flags` | line |
| `x1 y1 x2 y2 x y c flags` | curve with two control points |

The low 2 bits of the flags say what kind of point it is: 0 smooth, 1 corner, 2 tangent. The next bits are for the editor. After the flags there can be two point numbers for TrueType, each after a comma, or `x` and a hexadecimal mask that says which hints apply from here on. A contour may be followed by `Spiro` ... `EndSpiro`, the points of a spiro curve from which it was made.

`Refer` puts another letter in: its number, its Unicode, `N` or `S`, six numbers of a matrix as in PostScript, and flags.

**Bytes as text.** Pictures use the ASCII85 code: 4 bytes, high byte first, make a number that is written with 5 characters from `!` (0) to `u` (84). Four zero bytes are a single `z`. The last group is filled up with zeros and always has 5 characters, other than in PostScript.

**Pictures.** `Image:` has the width, height, kind (0 one bit, 1 palette, 2 RGB, 3 with alpha), bytes per row, number of colours, the transparent colour (hexadecimal), x and y of the upper left corner, the size of a pixel in x and y, and the number of packed bytes, 0 if not packed. Then come the colours, 3 bytes each, and the pixels, top row first. With RGB, a row has 3 bytes per pixel, red first. With alpha there are 4, alpha first. `EndImage` ends it. Newer files can have `Image2: image/png`, with the size of a whole PNG file, the place and the size of a pixel.

Only pictures of one bit are packed. Each row is a list of run lengths, in turn for set and clear bits, and starts with set ones:

- 0 to 254 is a length;
- 255 and 2 bytes, high byte first, is a longer one, or 255 itself;
- 255, 0, n, with n below 255: the row before comes n more times.

**Bitmap fonts.** `BitmapFont:` has the size in pixels, number of letters, height above and below the baseline, and bits per pixel. Then for each letter `BDFChar:` with the number of the letter, place in the code table, step to the next, smallest x, largest x, smallest y and largest y. All limits belong to the letter. The pixels follow as ASCII85, top row first. With one bit per pixel, a row has (largest x − smallest x) / 8 + 1 bytes, rounded down before adding, with the high bit left and a set bit for ink. Otherwise each pixel has a byte, even if the font has 2 or 4 bits. `BDFRefChar` puts another letter in, with a shift. `EndBitmapFont` ends it.

## Open questions and notes

- The description and the program differ. The text names the limits of `BDFChar` in the order smallest x, smallest y, largest x, largest y, but its own example and the program have both x first. For fonts with grey it works out shorter rows than the program uses.
- A remark in the program says that 255, 0, n repeats a row n + 1 times. Both its writer and its reader use n.
- This page rests on FontForge alone.

## Sources

- Date: no source
- [FontForge: Spline Font Database](https://fontforge.org/docs/techref/sfdformat.html)
- [FontForge: `sfd.cpp`](https://github.com/fontforge/fontforge/blob/99dcbc3e07f7eb29f6211ba0e837a8bcd1f39e2d/fontforge/sfd.cpp)
