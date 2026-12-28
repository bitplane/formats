---
id: duke-nukem-ii-graphics
name: "Duke Nukem II graphics (MNI, PAL)"
also_known_as: ["Duke Nukem II Actor Info", "Duke Nukem II Full-screen Images", "Duke Nukem II Palette Formats", "ACTRINFO.MNI"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["mni", "pal"]
mime_types: []
platforms: ["DOS"]
developers: ["Apogee Software"]
first_released: "<=1993"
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

# Duke Nukem II graphics (MNI, PAL)

Files of the DOS game Duke Nukem II: full screens with their own palette, the list that puts the figures together, the palettes, and the animations at the start. Most of them are inside one large file, `NUKEM2.CMP`. The squares that make up figures and backgrounds are on the page about [Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)](../a/apogee-ega-tiles.md), and those of the levels on [Duke Nukem II map tiles (CZone)](../d/duke-nukem-ii-czone.md).

## How to recognise it

There is no signature, except in the animations. A screen with 16 colours has 32,048 bytes. The one with 256 colours has 64,768. A palette file has 48 bytes. `.mni` is also the ending of levels, sounds and other files of the game.

## Versions and variants

| File | What it holds |
| --- | --- |
| `ACTRINFO.MNI` | sizes and places of the figures |
| `BONUSSCN`, `END*`, `HINTS`, `HY*`, `ITEMS*`, `KEYBOARD*`, `LOAD*`, `MESSAGE`, `ORDER*`, `PRIZES*`, `STORY`, `WEAPONS*` with `.MNI` | screens with 16 colours |
| `LCR.MNI` | the screen against illegal copies, 256 colours; only in the full version |
| `*.PAL` | palettes of 16 colours |
| `NUKEM2.F?` | animations |

## What opens it

| Program | What it does |
|---|---|
| [RigelEngine](https://github.com/lethal-guitar/RigelEngine) (C++) | a new engine for the game; reads all of these |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Actor Info](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Actor_Info), [Full-screen Images](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Full-screen_Images), [Palette Formats](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Palette_Formats), [Animation Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Animation_Format) and the [list of the game's files](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II)
- RigelEngine: [figures](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/actor_image_package.cpp), [screens](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/resource_loader.cpp), [squares and planes](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/ega_image_decoder.cpp), [palettes](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/palette.cpp), [animations](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/movie_loader.cpp)

## Samples

None recorded yet.

## Original software

- [Duke Nukem II](https://archive.org/details/apogee-duke-nukem-ii), Apogee Software, DOS, disc image

## Related formats

- [Apogee EGA tiles (Cosmo, Major Stryker, Duke Nukem II)](../a/apogee-ega-tiles.md): `ACTORS.MNI` and `DROP*.MNI`
- [Duke Nukem II map tiles (CZone)](../d/duke-nukem-ii-czone.md): the squares of a level
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the animations have this layout

## Technical specification

Numbers are stored low byte first.

### Screen with 16 colours
The picture has 320 x 200 pixels, stored as four planes of 8,000 bytes: blue, green, red and intensity. They give bits 0 to 3 of the colour number. A plane has 40 bytes for each row; the left pixel is in the highest bit. After the planes comes the palette, 48 bytes.

### Palette with 16 colours
Red, green and blue for each colour, one byte each. The values go from 0 to 68, not to 63. The game never sends them to the screen as they are. It lets the picture appear in 15 steps: in each it adds the value to a sum, and shows the sum divided by 16. So the value in the end is `value x 15 / 16`, rounded down, and that goes from 0 to 63.

### Screen with 256 colours
First 256 colours of three bytes, 0 to 63 as usual on VGA, then 64,000 bytes, one for each pixel.

### Figures, ACTRINFO.MNI
At the start is a table of 16-bit offsets, one for each figure. They count in units of 2 bytes from the start of the file. The first one is also the number of figures, as the first figure comes right after the table.

A figure has 4 bytes, and then 16 for each of its pictures:

| Size | Meaning |
| --- | --- |
| 2 | count of pictures |
| 2 | order of drawing, -1 to 3, signed; lower ones are drawn first |

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | reference point, x, signed |
| 2 | 2 | reference point, y, signed |
| 4 | 2 | height |
| 6 | 2 | width |
| 8 | 4 | where the squares start in `ACTORS.MNI` |
| 12 | 4 | unused |

All sizes are in squares of 8 x 8 pixels. The squares lie in rows from the top, each row from the left. A square has 40 bytes: for each of its rows a mask byte and the four planes. A set bit in the mask means clear.

Figure 29 is a font. It has only two bytes for each row of a square, the mask and one plane, so 16 bytes for a square. Its letters are 8 x 16 pixels.

In `ACTORS.MNI` no picture crosses a border of 65,536 bytes. Where the next picture would cross one, its beginning fills the rest of the block, and the whole picture is stored again after the border.

### Animations
The head has 128 bytes: file size, the number `AF11` hex, count of pictures, width and height. The width is always 320, the height 200. This is the layout of [FLI](../f/fli-flc.md). The first frame has a palette of 256 colours (kind 11) and a full picture (kind 15). All others have one block each with the changes (kind 12). As in other FLI files, the count in the head is one lower than the count of the frames in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Duke Nukem II](https://en.wikipedia.org/wiki/Duke_Nukem_II), 3 December 1993. Also the maker
- [Actor Info](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Actor_Info)
- [Full-screen Images](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Full-screen_Images)
- [Palette Formats](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Palette_Formats)
- [Animation Format](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II_Animation_Format)
- [list of the game's files](https://moddingwiki.shikadi.net/wiki/Duke_Nukem_II)
- [figures](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/actor_image_package.cpp)
- [screens](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/resource_loader.cpp)
- [squares and planes](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/ega_image_decoder.cpp)
- [palettes](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/palette.cpp)
- [animations](https://github.com/lethal-guitar/RigelEngine/blob/30afeff8f0b105eac77ee0a2fbd54b06e1a49b60/src/assets/movie_loader.cpp)
