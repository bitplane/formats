---
id: glyph-bitmap-distribution-format
name: "Glyph Bitmap Distribution Format (BDF)"
also_known_as: ["BDF", "Bitmap Distribution Format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bdf"]
mime_types: []
platforms: ["X Window System", "Unix", "any"]
developers: ["Adobe"]
first_released: "<=1988"
date_basis: "sourced limit: the X Consortium took over version 2.1"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Glyph Bitmap Distribution Format (BDF)

A bitmap font as plain text. Every character has its name, its code, its widths, and its picture as rows of hexadecimal digits. Adobe made it to pass on fonts for screens, and the X Window System took it over as the source form of its own fonts. Many programs still read and write it.

## How to recognise it

The first line is `STARTFONT` and a version number, such as `STARTFONT 2.1`. The last is `ENDFONT`.

## Versions and variants

| Version | What is new |
|---|---|
| 2.1 | the version of the X Window System. A character's name has 14 letters at most |
| 2.2 (1993) | a second set of widths for vertical writing, longer names, and widths that hold for the whole font |
| 2.3 | not from Adobe: grey fonts with 2, 4 or 8 bits for a pixel. Microsoft began it and FontForge gave it the number |

## What opens it

| Program | What it does |
|---|---|
| [FontForge](https://fontforge.org/) | reads and writes it |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| [bdftopcf](https://gitlab.freedesktop.org/xorg/util/bdftopcf) | makes PCF files from it (not checked) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe: Glyph Bitmap Distribution Format, version 2.2](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5005.BDF_Spec.pdf), 22 March 1993
- [FontForge: extensions for grey fonts](https://fontforge.org/docs/techref/BDFGrey.html)
- monobit, [`bdf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/bdf.py)
- [BDF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FBDF%2FBDF.TXT): version 2.1, as distributed by the X Consortium, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [GNU/X11R5 CD-ROM](https://archive.org/details/gnux11r5cdrom): 19 November 1991, Walnut Creek, disc image (600,305,664 bytes); it has for example `CONTRIB/COURR18.BDF` (30,642 bytes), `CONTRIB/COURB18.BDF` (31,894 bytes), `CONTRIB/FIXED.BDF` (30,720 bytes) and, for Chinese, `CONTRIB/MLX/CSONG16.BDF` (1,349,584 bytes)

## Original software

The disc under Samples has version 11, release 5 of the X Window System, which uses the format for its own fonts. The first program of Adobe for the format was not found.

## Related formats

- [Portable Compiled Format (PCF)](../p/portable-compiled-format.md): the binary form that X servers load
- [Server Normal Format (SNF)](../s/server-normal-format.md): the older binary form
- [Hanzi Bitmap Font (HBF)](../h/hanzi-bitmap-font.md): the same kind of text, with the pixels in files of their own

## Technical specification

The file is ASCII text. A line starts with a keyword, and the values follow it with spaces between. In version 2.2 a line may have up to 65,535 letters. Lines that start with `COMMENT` can stand anywhere.

**For the whole font**

| Keyword | Values |
|---|---|
| `STARTFONT` | version |
| `CONTENTVERSION` | a number for the edition of the font (2.2) |
| `FONT` | name |
| `SIZE` | size in points, dots per inch across, dots per inch down. A fourth number, if there, is the number of bits for a pixel |
| `FONTBOUNDINGBOX` | width, height, x and y of the lower left corner, counted from the origin. The box is large enough for all characters |
| `METRICSSET` | 0 for horizontal writing, 1 for vertical, 2 for both |
| `STARTPROPERTIES` | number of properties. Each has a line with a name and a whole number, or a text in double quotes. A quote inside the text is written twice. `ENDPROPERTIES` ends the list |
| `CHARS` | number of characters |
| `ENDFONT` | none; the end |

**For each character**

| Keyword | Values |
|---|---|
| `STARTCHAR` | name |
| `ENCODING` | code in Adobe Standard Encoding. If the character has none, the code is −1, and a second number may follow |
| `SWIDTH` | width in x and y, in thousandths of the font size |
| `DWIDTH` | width in x and y, in pixels: how far the next character is away |
| `SWIDTH1`, `DWIDTH1` | the same for vertical writing |
| `VVECTOR` | from the origin for horizontal writing to the origin for vertical writing |
| `BBX` | width, height, x and y of the lower left corner of the picture, counted from the origin |
| `BITMAP` | the picture follows, one line for each row |
| `ENDCHAR` | none; the end |

In version 2.2 the widths and `VVECTOR` can also stand in the first part, and then hold for every character that has no values of its own.

**Pixels.** Each line is one row, from the top down. The row is written in hexadecimal digits, two for each byte. The highest bit is the leftmost pixel, and 1 is ink. The row is filled up with zeros on the right to a whole byte: a character 9 pixels wide has four digits on a line.

In grey fonts a byte holds 4, 2 or 1 pixels instead of 8. FontForge adds a property `BITS_PER_PIXEL` to such fonts.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Glyph_Bitmap_Distribution_Format) says that the X Consortium adopted version 2.1 in 1988
- [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/BDF)
- [Adobe: Glyph Bitmap Distribution Format, version 2.2](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5005.BDF_Spec.pdf)
- [FontForge: extensions for grey fonts](https://fontforge.org/docs/techref/BDFGrey.html)
- [`bdf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/bdf.py)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
