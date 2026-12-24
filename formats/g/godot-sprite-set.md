---
id: godot-sprite-set
name: "GoDot sprite set (SPS)"
also_known_as: ["SPS", "Sprite Set"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: ["Arndt Dettke"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# GoDot sprite set (SPS)

Several sprites of the Commodore 64 put together to one larger picture, or to the frames of an animation. GoDot, a picture editor for that computer, defines the format. One of its tools turns sprites into such a set.

## How to recognise it

A file begins with "god7", `47 4F 44 37`. The file name begins with `sps.`.

## Versions and variants

The description on GoDot's site gives March 2022 as the state of the format. The field for the kind of animation decides how some of the others are read; see below.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads the sets and writes multicolour ones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: BossConvert](https://www.godot64.de/german/m_bosscon.htm): the tool and the table of the format (in German)
- [GoDot: l_SPSTo4Bit.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_SPSTo4Bit.a): the loader's source
- [GoDot: m_BossConvert.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/modifiers/m_BossConvert.a): the source of the tool that writes sets

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SpritePad](../s/spritepad.md): another format for sprites of this computer
- [GoDot](../g/godot.md): GoDot's own picture format
- [GoDot font (Commodore 64)](../g/godot-c64-font.md): GoDot's fonts

## Technical specification

| Offset | Content |
|---|---|
| 0 | "god7" |
| 4 | width in sprites, at most 8 |
| 5 | height in sprites, at most 9 or 10 |
| 6 | 0 hires, 1 multicolour |
| 7 | 1 if the sprites overlap by two pixels |
| 8 | background colour |
| 9 | first shared colour, for the pixel value 01 |
| 10 | second shared colour, for the pixel value 11 |
| 11 | arrangement: 0 side by side, 1 one below the other |
| 12 | 1 if packed |
| 13 | animation: 0 none, 1 each frame is one sprite, 2 or more: number of sprites in a frame |
| 14 | number of frames; without animation, the number of sprites in this file |
| 15 | number of files that follow; they have the same name with a number of four digits |

Then comes, for each frame:

1. One byte with the time: 0 stands still, 1 is the fastest, 255 the slowest.
2. One byte with the number of sprites in the frame after the "optimising" step, at most width times height.
3. A table of sprite pointers as the video chip uses them (numbers of blocks of 64 bytes), one byte for each place: width times height. In an animation of single sprites it is as long as the number of frames. GoDot's own tool doesn't work them out yet and fills the table with `AD`.
4. The sprites, 64 bytes each.

A byte `AD` ends the file.

A sprite has 21 lines of three bytes. In multicolour two bits make a pixel, the highest pair on the left: 00 is clear, 01 and 11 are the shared colours, 10 the sprite's own colour, which is kept in the 64th byte.

If the set is packed, `AD`, a count and a value stand for that many times the value; a count of 0 means 256. Each frame is packed for itself.

## Open questions and notes

- In the part of the loader that was read there is no code for packed sets, and it skips the table of places by the number at offset 14.
- The date limit is the first version of the loader, August 2008.

## Sources

- [GoDot: BossConvert](https://www.godot64.de/german/m_bosscon.htm)
- [GoDot: l_SPSTo4Bit.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_SPSTo4Bit.a)
- [GoDot: m_BossConvert.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/modifiers/m_BossConvert.a)
