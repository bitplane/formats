---
id: jill-sha
name: "SHA (Jill of the Jungle, Xargon)"
also_known_as: ["SHA", "Jill of the Jungle tileset", "shape file"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["sha", "xr1", "xr2", "xr3"]
mime_types: []
platforms: ["DOS"]
developers: ["Epic MegaGames"]
first_released: "<=1992"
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

# SHA (Jill of the Jungle, Xargon)

A file with up to 128 sets of pictures: tiles, figures and fonts. It is used in three DOS games by Epic MegaGames: Jill of the Jungle (1992), Kiloblaster (1992) and Xargon (1994). The same pictures serve for CGA, EGA and VGA, because each set has a table that gives a colour for each kind of screen.

## How to recognise it

No signature. The file starts with 128 4-byte offsets and 128 2-byte sizes, so the first set in use starts at 768 or later. A size of 0 means that the set isn't used. In Xargon the files are `GRAPHICS.XR1` to `GRAPHICS.XR3`, and there is no `.SHA` ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Camoto (libgamegraphics)](https://github.com/Malvineous/libgamegraphics) | reads and writes the sets |
| [OpenJill](https://github.com/emeric-martineau/openjill) (Jill of the Jungle rebuilt in Java) | draws the pictures from the original files |
| [Xargon for SDL](https://github.com/Malvineous/xargon) | the game for today's systems, made from its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: SHA Format](https://moddingwiki.shikadi.net/wiki/SHA_Format)
- The source of Xargon, released by its author: [the files on GitHub](https://github.com/dos-games/vanilla-xargon/tree/943bb9a2bffc787ab3ce8da07f0af4b374f0b30e), `source/shapeman.c` and `include/gr.h`
- Camoto: [`tls-jill.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-jill.cpp)

## Samples

Kiloblaster and Xargon are free since 2008, with their data: RGB Classic Games offers [Kiloblaster](https://www.classicdosgames.com/game/Kiloblaster.html) and [Xargon](https://www.classicdosgames.com/game/Xargon.html).

## Original software

Jill of the Jungle, Kiloblaster and Xargon.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128 × 4 | offset of each set |
| 512 | 128 × 2 | size of each set |
| 768 | | the sets |

Xargon uses only the first 64 sets. Each set:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of pictures |
| 1 | 2 | number of turned versions, always 1 |
| 3 | 2 | memory needed for CGA |
| 5 | 2 | memory needed for EGA |
| 7 | 2 | memory needed for VGA |
| 9 | 1 | bits for a colour in the table |
| 10 | 2 | flags: 1 is a font, 4 is a set of level tiles |

Then the colour table follows, unless the set is a font or has 8 bits. It has 2 to the power of the number of bits entries of four bytes: the colour for CGA, for EGA, for VGA, and a zero.

Then come the pictures: width, height and type, a byte each, and the pixels. In type 0 each pixel is a byte, row by row, and goes through the colour table. ModdingWiki lists two more types, one with 4 or 2 bits for a pixel and one with runs. It says that the games don't use them, and Xargon only reads type 0.

**Palette.** In Xargon and Kiloblaster a picture of 64 × 12 in a set with 8 bits is not a picture but a palette: 256 colours of three bytes, 0 to 63. Camoto looks for the palette of Xargon in set 5. Whether Jill of the Jungle can have such a picture isn't known.

## Open questions and notes

- Kiloblaster takes only the colours 15 to 240 from its palette picture.

## Sources

- Date: [RGB Classic Games](https://www.classicdosgames.com/game/Jill_of_the_Jungle.html)
- [ModdingWiki: SHA Format](https://moddingwiki.shikadi.net/wiki/SHA_Format)
- [the files on GitHub](https://github.com/dos-games/vanilla-xargon/tree/943bb9a2bffc787ab3ce8da07f0af4b374f0b30e)
- [`tls-jill.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-jill.cpp)
