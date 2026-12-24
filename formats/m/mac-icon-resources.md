---
id: mac-icon-resources
name: "Macintosh icon resources"
also_known_as: ["ICON", "ICN#", "SICN", "cicn", "icon family"]
kinds: ["icon or cursor"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
first_released: "<=1987"
date_basis: "sourced limit: Color QuickDraw came with the Macintosh II in 1987, Wikipedia; the black-and-white icons are older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "mime type"]
---

# Macintosh icon resources

The small pictures of programs, files and buttons in the classic Mac OS. They are kept as resources, small numbered records in the resource fork of a file. Each kind of icon has its own type of four letters. They came before the single file of [ICNS](../i/icns.md).

## How to recognise it

There is no signature inside the data. The resource type says what the record is, and its length must fit. A file with the ending `rsrc` holds a whole resource fork.

## Versions and variants

| Type | Size in pixels | Bits a pixel | Bytes | Mask |
|---|---|---|---|---|
| `ICON` | 32 x 32 | 1 | 128 | none |
| `ICN#` | 32 x 32 | 1 | 256 | second picture |
| `icl4` | 32 x 32 | 4 | 512 | from `ICN#` |
| `icl8` | 32 x 32 | 8 | 1024 | from `ICN#` |
| `ics#` | 16 x 16 | 1 | 64 | second picture |
| `ics4` | 16 x 16 | 4 | 128 | from `ics#` |
| `ics8` | 16 x 16 | 8 | 256 | from `ics#` |
| `icm#` | 16 x 12 | 1 | 48 | second picture |
| `icm4` | 16 x 12 | 4 | 96 | from `icm#` |
| `icm8` | 16 x 12 | 8 | 192 | from `icm#` |
| `SICN` | 16 x 16 | 1 | 32 for each picture | the second picture, by custom |
| `cicn` | any | 1, 2, 4 or 8 | varies | inside |

`kcs#`, `kcs4` and `kcs8` have the same layout as `ics#`, `ics4` and `ics8`.

An icon family is the set of `ICN#`, `icl4`, `icl8`, `ics#`, `ics4` and `ics8` with the same number. The Finder shows only icons from such a family. Menus and dialog boxes use `ICON` and `cicn`.

## What opens it

| Program | What it does |
|---|---|
| [resource_dasm](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md) | Turns all these types into pictures, from a resource fork |
| [cicn Extractor](https://github.com/boredzo/cicn-Extractor/blob/f35560f987104233290349bd8ab8966738cb578e/README.md) | Takes `cicn` icons out of old programs, for Mac OS X. It lets the system do the drawing, so it says nothing about the layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Color Icon Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-268.html), in Apple's *Inside Macintosh: Imaging With QuickDraw*, 1996.
- [The Color Table Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-267.html), in the same book.
- [Introduction to the Icon Utilities](https://developer.apple.com/library/archive/documentation/mac/MoreToolbox/MoreToolbox-270.html), in Apple's *Inside Macintosh: More Macintosh Toolbox*.
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc) and [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh), the reader of resource_dasm.
- [QuickDrawDefaultColorTables.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/QuickDrawDefaultColorTables.cc), the fixed colours of the 4-bit and 8-bit icons.
- [default_ctab_values.c](https://github.com/ctm/executor/blob/50045ca1e3e92384f892fe87ebf380e8b253187f/src/default_ctab_values.c), the default colour tables for 1, 2, 4 and 8 bits in the emulator Executor (1994).
- [graphics-data.h](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/director/graphics-data.h), the Macintosh palettes that ScummVM found in Director 4 for Windows.
- [HCResource.java](https://github.com/pgostation/HyperZebra/blob/d63f7eaacf8bcfc9238ce81adba51d17897ebfc8/HCResource.java), a reader from 2017 in HyperZebra, a player for HyperCard stacks.

## Samples

None recorded yet.

## Original software

Apple's ResEdit was the usual editor. Rez made resources from a text, and DeRez turned them back into text.

## Related formats

- [ICNS](../i/icns.md) holds the icons of later systems in one file, partly with the same types.
- [Macintosh cursor resources](../m/mac-cursor-resources.md) and [Macintosh pattern resources](../m/mac-pattern-resources.md) are made in the same way.
- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md) and [Macintosh font suitcase](../m/mac-font-suitcase.md) are fonts kept as resources.

## Technical specification

All numbers are big endian. Rows run from the top down. The highest bits of a byte are the pixel on the left. In a picture with 1 bit a pixel, 1 is black and 0 is white. In a mask, 1 means that the pixel is drawn.

**Fixed sizes.** All types except `cicn` are bare pixels without a header. An `ICN#`, `ics#` or `icm#` normally has two pictures, first the icon and then its mask. The colour types hold no colour table: the numbers point into the fixed table of the system.

**The system's 16 colours.** Two unrelated sources agree on the values in the second column: the default table of the Macintosh emulator Executor, and a table that the ScummVM project found in the resources of Director 4 for Windows. Executor has 16 bits for each part of a colour, and only the upper 8 are given here. resource_dasm draws 4-bit icons with other, rounder values (third column).

| Number | Executor and Director | resource_dasm |
|---|---|---|
| 0 | `FFFFFF` | `FFFFFF` |
| 1 | `FCF305` | `FFFF00` |
| 2 | `FF6402` | `FF6600` |
| 3 | `DD0806` | `DD0000` |
| 4 | `F20884` | `FF0099` |
| 5 | `4600A5` | `330099` |
| 6 | `0000D4` | `0000DD` |
| 7 | `02ABEA` | `0099FF` |
| 8 | `1FB714` | `00BB00` |
| 9 | `006411` | `006600` |
| 10 | `562C05` | `663300` |
| 11 | `90713A` | `996633` |
| 12 | `C0C0C0` | `CCCCCC` |
| 13 | `808080` | `888888` |
| 14 | `404040` | `444444` |
| 15 | `000000` | `000000` |

**The system's 256 colours.** Here Executor, Director and resource_dasm agree in every value. The table follows a rule:

| Numbers | Colours |
|---|---|
| 0–214 | all mixtures of the levels `FF`, `CC`, `99`, `66`, `33`, `00`, without black. Blue changes fastest, then green, then red |
| 215–224 | red `EE`, `DD`, `BB`, `AA`, `88`, `77`, `55`, `44`, `22`, `11` |
| 225–234 | the same levels in green |
| 235–244 | the same levels in blue |
| 245–254 | the same levels in grey |
| 255 | black |

So a mixture has the number 36*r* + 6*g* + *b*, where each part counts from 0 for `FF` to 5 for `00`.

**Colour icon (`cicn`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 50 | pixel map, see below |
| 50 | 14 | bitmap record of the mask |
| 64 | 14 | bitmap record of the black-and-white icon |
| 78 | 4 | used in memory only |
| 82 | varies | mask: bytes in a row times height |
| | varies | black-and-white icon. It is missing if its bytes in a row are 0 |
| | varies | colour table |
| | varies | colour pixels: bytes in a row times height |

A bitmap record is the first 14 bytes of a pixel map.

**Pixel map**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | address in memory, not used in the file |
| 4 | 2 | bytes in a row. The two highest bits are flags and must be cut off |
| 6 | 8 | top, left, bottom and right edge, 2 bytes each. Height is bottom minus top, width is right minus left |
| 14 | 2 | version |
| 16 | 2 | kind of packing, 0 for none |
| 18 | 4 | packed size |
| 22 | 4 | pixels in an inch across, as 16.16 fixed point |
| 26 | 4 | the same down |
| 30 | 2 | pixel type: 0 for numbers into a colour table |
| 32 | 2 | bits a pixel |
| 34 | 2 | parts of a pixel |
| 36 | 2 | bits in each part |
| 38 | 4 | distance to the next plane |
| 42 | 4 | place of the colour table. A `cicn` doesn't need it, as the table follows the bitmaps |
| 46 | 4 | reserved |

**Colour table**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | seed, a number that names the table |
| 4 | 2 | flags: 0 for a table of a picture, `8000` for a table of a screen |
| 6 | 2 | number of colours minus 1 |
| 8 | 8 each | colours: number of the colour, red, green, blue, 2 bytes each |

The colours need not be in order: a pixel value is looked up by the number in the entry. With the flag `8000`, the place in the table counts instead.

## Open questions and notes

- The 16 colours of Executor and Director were not compared with a System file itself. Why resource_dasm uses other values for icons is not known.
- ScummVM keeps the 16 colours only as a comment. Director's own 4-bit pictures need another table, which the project took from pictures of the screen.
- HyperZebra looks for the 4 unused bytes at offset 78 only after the two bitmaps. Apple's list of the parts and resource_dasm both have them before the mask, and this page follows them. HyperZebra then begins to read the mask 4 bytes too early.
- HyperZebra can also unpack a `cicn` whose field for packing isn't 0. resource_dasm doesn't look at that field. Whether such icons exist is not known.
- resource_dasm draws a pixel with the highest possible number as black when the colour table has no entry for it. Its author isn't sure whether that is right.
- Apple says that the pictures in `SICN` are meant as 12 by 16 pixels, although they are stored as 16 by 16.

## Sources

- Date: [QuickDraw](https://en.wikipedia.org/wiki/QuickDraw), Wikipedia.
- [The Color Icon Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-268.html)
- [The Color Table Resource](https://developer.apple.com/library/archive/documentation/mac/QuickDraw/QuickDraw-267.html)
- [Introduction to the Icon Utilities](https://developer.apple.com/library/archive/documentation/mac/MoreToolbox/MoreToolbox-270.html)
- [ResourceFile.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFile.cc)
- [ResourceFormats.hh](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/ResourceFormats.hh)
- [QuickDrawDefaultColorTables.cc](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/QuickDrawDefaultColorTables.cc)
- [default_ctab_values.c](https://github.com/ctm/executor/blob/50045ca1e3e92384f892fe87ebf380e8b253187f/src/default_ctab_values.c)
- [graphics-data.h](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/director/graphics-data.h)
- [HCResource.java](https://github.com/pgostation/HyperZebra/blob/d63f7eaacf8bcfc9238ce81adba51d17897ebfc8/HCResource.java)
