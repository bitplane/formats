---
id: shadow-warrior-1993-beta-graphics
name: "Shadow Warrior 1993 beta graphics"
also_known_as: ["Shadow Warrior (1993 Beta) image"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["3D Realms"]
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
needs: ["date", "samples", "original software"]
---

# Shadow Warrior 1993 beta graphics

Two picture formats from an early version of Shadow Warrior, known as the 1993 beta. The finished game, from 1997, doesn't use them. One is a wide background split over four files. The other is for all other pictures. Both store the pixels in four parts, as the VGA card wants them.

## How to recognise it

No signature. The background is four entries of 32,100 bytes each in the game's archive, with the type numbers 130 to 133. A picture of the other kind starts with its height in one byte and its width in two, and its four parts fill the file to the last byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Camoto (libgamegraphics)](https://github.com/Malvineous/libgamegraphics) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Background Image Format](https://moddingwiki.shikadi.net/wiki/Shadow_Warrior_%281993_Beta%29_Background_Image_Format) and [Image Format](https://moddingwiki.shikadi.net/wiki/Shadow_Warrior_%281993_Beta%29_Image_Format), by Malvineous
- Camoto: [`img-sw93beta-bg-planar.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-sw93beta-bg-planar.cpp) and [`img-sw93beta-planar.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-sw93beta-planar.cpp), by the same person

## Samples

None recorded yet.

## Original software

The early version itself was not found at archive.org.

- [Shadow Warrior Classic (1997)](https://store.steampowered.com/app/238070), Windows, free at Steam. Since May 2017 it also brings two early versions, [as players reported](https://forums.duke4.net/topic/9298-shadow-warrior-betas-released/). Whether one of them is the beta of 1993 is not known

## Related formats

None known.

## Technical specification

All pixels are indexes into a palette of 256 colours that is stored elsewhere.

**Background.** The picture is 1712 × 75. Each of the four files has 428 × 75 pixels, row by row. The file with the number 130 has the pixels whose x leaves 0 when divided by 4, 131 those with 1, and so on.

**Other pictures.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | height |
| 1 | 2 | width, little-endian |
| 3 | | four parts |

Each part has one byte with its own width, and then this width × height pixels, row by row. The parts have the pixels whose x leaves 0, 1, 2 and 3 when divided by 4. If the width of the picture isn't a multiple of 4, the later parts are one pixel narrower.

## Open questions and notes

- The background isn't shown in the game. ModdingWiki thinks it was meant to be the sky, and says that a build from May 1994 has another version of it.
- One search found no other description.

## Sources

- Date: no source
- [Background Image Format](https://moddingwiki.shikadi.net/wiki/Shadow_Warrior_%281993_Beta%29_Background_Image_Format)
- [Image Format](https://moddingwiki.shikadi.net/wiki/Shadow_Warrior_%281993_Beta%29_Image_Format)
- [`img-sw93beta-bg-planar.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-sw93beta-bg-planar.cpp)
- [`img-sw93beta-planar.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/img-sw93beta-planar.cpp)
- [Duke4.net: Shadow Warrior betas released!](https://forums.duke4.net/topic/9298-shadow-warrior-betas-released/)
