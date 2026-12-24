---
id: jazz-jackrabbit-fonts
name: "Jazz Jackrabbit fonts (.0fn)"
also_known_as: ["0FN", "FONTS.000"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["0fn", "000"]
mime_types: []
platforms: ["DOS"]
developers: ["Epic MegaGames"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# Jazz Jackrabbit fonts (.0fn)

The letters of Jazz Jackrabbit (1994), a platform game for DOS. Each `.0fn` file has one font with letters of many sizes and colours. `FONTS.000` has the letters used on the panel, in a simpler layout.

## How to recognise it

A `.0fn` file starts with the text `Digital Dimensions` and the byte 1A. The cutscenes of the game (`.0sc`) start with the same 19 bytes; in a font, the bytes at 21 and 22 are 0.

`FONTS.000` has no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | loads both kinds |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | opens and saves both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Font Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Font_Format): the `.0fn` files, with the order of the letters
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression): how the letters are packed
- Source: OpenJazz's [`font.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/gfx/font.cpp); Engie File Converter's [`FileFramesJazzFontC.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Epic/FileFramesJazzFontC.cs) (`.0fn`) and [`FileFramesJazzFont.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Epic/FileFramesJazzFont.cs) (`FONTS.000`)

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS.

## Related formats

- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md), [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md), [Jazz Jackrabbit menu and panel](../j/jazz-jackrabbit-screens.md), [Jazz Jackrabbit planet picture](../j/jazz-jackrabbit-planet.md): other graphics of the game
- [Jazz Jackrabbit cutscene (.0sc)](../j/jazz-jackrabbit-cutscene.md): the films, which name the fonts they use

## Technical specification

Numbers are little-endian. A font has no palette: its pixels are numbers of colours in the palette of the screen.

**`.0fn`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 18 | text `Digital Dimensions` |
| 18 | 1 | 1A |
| 19 | 1 | width of a space |
| 20 | 1 | height of a line |
| 21 | 2 | 0 |
| 23 | | letters to the end of the file |

Each letter starts with its size after unpacking (2 bytes). If that is 0, there is no letter and the next one follows. Otherwise there is a packed block, which gives the width (2 bytes), the height (2 bytes) and width × height pixels, a byte each, row by row from the top. Colour 0 is clear.

Most fonts have the letters A to Z, a to z, the figures, some brackets, letters with accents and punctuation, in that order and not in the order of ASCII. OpenJazz takes a to z first and then A to Z. The ModdingWiki has the full table. A font can have up to 127 letters.

**A packed block** starts with its length without these 2 bytes. Codes follow:

| Code | Meaning |
|---|---|
| 0 | one more byte follows, which is copied; then the block ends |
| 1 to 127 | copy that many bytes |
| 128 to 255 | repeat the next byte; the low 7 bits say how often |

**`FONTS.000`** starts with the number of letters (2 bytes). Each letter has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width divided by 4 |
| 2 | 2 | height |
| 4 | 2 | width/4 × height |
| 6 | 2 | 0 |
| 8 | | four pictures: columns 0, 4, 8 and so on, then 1, 5, 9, then 2, 6, 10, then 3, 7, 11 |

The order is A to Z, 0 to 9 and a dollar sign, 37 in all. The letters aren't packed, and colour 254 is clear by Engie File Converter.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: Jazz Jackrabbit Font Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Font_Format)
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression)
- [`font.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/io/gfx/font.cpp)
- [`FileFramesJazzFontC.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Epic/FileFramesJazzFontC.cs)
- [`FileFramesJazzFont.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Epic/FileFramesJazzFont.cs)
