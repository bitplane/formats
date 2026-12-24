---
id: apple-iigs-bitmap-font
name: "Apple IIGS bitmap font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Apple"]
first_released: "1986"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["appleIIgsFont"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple IIGS bitmap font

Pixel fonts of the Apple IIGS. They are Macintosh fonts of the 1980s with a short header in front and the bytes of each number swapped.

## How to recognise it

File type `$C8` with the auxiliary type `$0000`. The file starts with the length of the font's name (1 byte) and the name.

## Versions and variants

Later versions of the system added a field to the header, for fonts with larger tables. TrueType fonts have the auxiliary type `$0001` and are another format.

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) (open source, C#) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Bitmap Font](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/BitmapFont-notes.md), which also lists Apple's own documents

## Samples

None found yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

After the name comes the header, in 16-bit numbers with the low byte first: distance to the font record in words (usually 6), family number, style, size in points, version (usually `$0101`) and greatest width.

The font record is the Macintosh one: kind, first and last character, greatest width, kerning, descent, width and height of the letter box, position of the width table, ascent, descent, line gap, and width of the picture in words. The position of the width table is counted in words, from the place of that number itself. Then follow:

- one wide picture with all characters side by side, one bit for each pixel, the highest bit leftmost. These bytes are not swapped;
- the position of each character in that picture;
- the offset (high byte) and width (low byte) of each character; `FFFF` if the character is missing.

Both tables have two entries more than there are characters. One of them is the sign for a missing character.

## Open questions and notes

None recorded yet.

## Sources

- Date: the Apple IIGS came out in 1986 ([Wikipedia](https://en.wikipedia.org/wiki/Apple_IIGS))
- <https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/BitmapFont-notes.md>
