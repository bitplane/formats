---
id: bgi-stroked-font
name: "Borland BGI stroked font"
also_known_as: ["CHR", "BGI font", "Borland stroked font"]
kinds: ["vector", "font"]
extensions: ["chr"]
mime_types: []
platforms: ["DOS"]
developers: ["Borland"]
first_released: "1987"
date_basis: "the year of the graphics library it was made for"
registry_ids:
  just_solve: "CHR (Borland font)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Borland BGI stroked font

A font made of straight lines, for the graphics library of Borland's Turbo C and Turbo Pascal (Borland Graphics Interface). Borland delivered ten of them, among them `TRIP.CHR`, `LITT.CHR`, `SANS.CHR` and `GOTH.CHR`, and many DOS programs used them.

## How to recognise it

Borland's fonts start with `PK`, two bytes 08, and `BGI Stroked Font`. The two letters are not those of a ZIP file. Only `PK` is really needed. The text after it is free, up to a byte 1A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/borland.py) | reads and writes the fonts, and turns them into bitmap fonts |
| FE, Borland's own font editor (DOS) | opens and saves them, says ModdingWiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki, BGI Stroked Font](https://moddingwiki.shikadi.net/wiki/BGI_Stroked_Font): the format in detail, with two programs that draw it
- [monobit, `borland.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/borland.py): the second reader
- [Archive Team wiki, CHR (Borland font)](http://fileformats.archiveteam.org/wiki/CHR_%28Borland_font%29): links

## Samples

None recorded yet.

## Original software

- [Turbo Pascal 5.5](https://archive.org/details/TurboPascal55), Borland, May 1989, for DOS. The file `Disk2/BGI.ARC` in `tp55.zip` is the archive for the graphics library
- [Turbo C 2.0, Italian](https://archive.org/details/disk_20220522_20220522_1820), 1988, for DOS
- [Turbo C++ 3.0](https://archive.org/details/turbo-c-v-3.0-borland-1992), 1992, for DOS

None of them was opened for this page.

## Related formats

[BGI image](../b/bgi-image.md) is a picture from the same graphics library.

## Technical specification

Numbers have the low byte first.

**Start of the file.** `PK`, then a text that ends with the byte 1A, at most 256 bytes together. After it:

| Offset after 1A | Size | Meaning |
|---|---|---|
| 0 | 2 | length H of this whole first part, from the start of the file. 128 in Borland's fonts |
| 2 | 4 | name of the font |
| 6 | 2 | length of the rest of the file |
| 8 | 2 | version: large part, small part. At least 1 |
| 10 | 2 | version of the library: large part, small part. At most 1 |

Zeros fill it up to H.

**Font header,** at H:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `+` |
| 1 | 2 | number of characters, N |
| 3 | 1 | not known |
| 4 | 1 | first character |
| 5 | 2 | offset of the strokes, counted from H |
| 7 | 1 | "scan flag", 0 or 1. Its purpose isn't known |
| 8 | 1 | highest point above the origin, with sign |
| 9 | 1 | base line, with sign, normally 0 |
| 10 | 1 | lowest point, with sign, below 0 |
| 11 | 5 | 0 |
| 16 | 2 × N | for each character, the offset of its strokes, counted from the start of the strokes |
| 16 + 2 × N | N | width of each character |

**Strokes.** Each step has two bytes, one for x and one for y. The low 7 bits of each are a number with sign, −64 to 63. The top bits are the command:

| Top bit of x | Top bit of y | Meaning |
|---|---|---|
| 0 | 0 | end of the character |
| 0 | 1 | "scan". Borland's programs skip it. It is only in the font BOLD |
| 1 | 0 | move to x, y |
| 1 | 1 | line to x, y |

All places count from the origin of the character. y goes **up** from the base line. The next character starts after the width.

Borland's library draws the font in its own size with size number 4. The other sizes are 1: 3/5, 2: 2/3, 3: 3/4, 5: 4/3, 6: 5/3, 7: 2, 8: 5/2, 9: 3.

## Open questions and notes

- The library moves the font in memory to an address that can be divided by 16. A font with a wrong length at offset 6, or with fewer than 15 zeros before H, breaks when it does.
- The library finds a font by its file name, which must have four letters and be the same as the name inside.

## Sources

- Date: [ModdingWiki, BGI Stroked Font](https://moddingwiki.shikadi.net/wiki/BGI_Stroked_Font): "to work with their 1987 graphics API"
- [monobit, `borland.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/vector/borland.py)
- [Archive Team wiki, CHR (Borland font)](http://fileformats.archiveteam.org/wiki/CHR_%28Borland_font%29)
