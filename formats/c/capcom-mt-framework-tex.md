---
id: capcom-mt-framework-tex
name: "MT Framework texture (Capcom)"
also_known_as: ["MT TEX", "XET"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "PlayStation 4", "Xbox 360", "Nintendo 3DS", "Nintendo Switch", "Android", "iOS", "Wii"]
developers: ["Capcom"]
first_released: "<=2007"
date_basis: "sourced limit: the year of a game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MT Framework texture (Capcom)

The texture of MT Framework, the game engine of Capcom. Lost Planet and the Capcom Fighting Collection are among the games. The first bytes have stayed the same, but the header has changed several times.

## How to recognise it

Begins with the text `TEX` and a zero byte, or with a zero byte and `XET` if numbers have the high byte first. On phones it begins with `TEX` and a space. The version comes next.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Capcom/plugin_mt_framework/Images/MtTex.cs) (Windows, Linux, macOS) | shows, exports and replaces the pictures of all versions but the one for the Wii |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CapcomTEX.cs) (Windows) | converts files of the Nintendo 3DS to PNG |
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_2_TEX_TEX.java) (Windows, Linux, macOS) | shows and converts the pictures of Lost Planet and the Capcom Fighting Collection |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `MtTex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Capcom/plugin_mt_framework/Images/MtTex.cs) and [`MtTexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Capcom/plugin_mt_framework/Images/MtTexSupport.cs): all versions, with the lists of formats
- [Scarlet, `CapcomTEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CapcomTEX.cs): the 3DS
- [Game Extractor, viewer for Lost Planet](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_2_TEX_TEX.java): versions 0x70 and 0xA3 or 0x9D

## Samples

None recorded yet.

## Original software

- [Lost Planet: Extreme Condition](https://archive.org/details/lost-planet-extreme-condition-2007-capcom-havok-2-disc-set), 2007, two discs, for Windows
- [Lost Planet: Extreme Condition, disc for the press](https://archive.org/details/lost-planet-ec-review-nov-6-2006.-7z), November 2006, for the Xbox 360
- [Street Fighter IV 1.00.06](https://archive.org/details/STREET_FIGHTER_IV_1.00.06_ios_3.0), for iOS. Whether its textures are of this kind was not checked

None of them was opened for this page.

## Related formats

- [MT Framework model](../m/mt-framework-mod.md): the models of the same engine

## Technical specification

**Versions 0x97 to 0xA6.** The signature is followed by three numbers of 4 bytes, cut into groups of bits. The lowest bits come first:

| Number | Bits | Meaning |
|---|---|---|
| 1 | 12 | version |
| | 12 | not known. If it is 0x40, 0x6C more bytes stand between the header and the list (3DS) |
| | 4 + 4 | not known, flags about alpha |
| 2 | 6 | number of mipmaps, with the picture itself |
| | 13 | width |
| | 13 | height |
| 3 | 8 | number of pictures |
| | 8 | format |
| | 16 | not known |

Then comes a list with 4 bytes for each mipmap of each picture: where it is.

| Version | Console | About the list |
|---|---|---|
| 0x97, 0x9A | PlayStation 3 | from the start of the file |
| 0x9D | PC, PlayStation 3, PlayStation 4 | from the start of the file |
| 0xA0, 0xA1 | Switch | the size of all data stands before the list |
| 0xA3 | 3DS, PC, Switch | the 3DS has no list. The Switch has the size before it, and the PC has one more number |
| 0xA4 | 3DS | no list |
| 0xA5, 0xA6 | 3DS | counted from the end of the list |

**Older versions.**

| Version | Layout after the signature (bytes) |
|---|---|
| 0x66 (PlayStation 3, high byte first) | version 2, kind 1, unknown 1, mipmaps 1, pictures 1, width 2, height 2, unknown 2, format 4, four floating point numbers. Then the list |
| 0x70 (PC) | version 2, kind 1, unknown 1, mipmaps 1, pictures 1, unknown 2, width 2, height 2, unknown 4, format 4, four floating point numbers. Then the list |
| 0x87 (PC) | 12 bytes of bit groups: version 8, flag 8, unknown 16 and 4, mipmaps 4, unknown 9, width 13, free 2, height 13, pictures 19. Then the format 4 and the list |
| 0x87 (Wii) | at 0x20 a file of Nintendo's own begins, with the text `bres` |
| 9 (phones) | version 16 bits, format 8, unknown 8, 4 and 28, width 13, height 13, mipmaps 4, free 2. Then the pixels, or a list with three places and three sizes, one picture for each kind of graphics chip |

In versions 0x66 and 0x70 the format is the text `DXT1`, `DXT3` or `DXT5`, turned round if the high byte comes first, or 0x15 for 32 bits. If the kind in version 0x66 is 0x31, 0x6C more bytes stand before the list.

**Formats.** The same number can mean different things on two consoles, so the reader has a list for each. On the 3DS: 1 is 16 bits with 4 for each part, 2 is 5, 5, 5 and 1, 3 is 32 bits, 4 is 5, 6 and 5, 5 is alpha, 6 is grey, 7 is grey and alpha, 11 is ETC1, 12 is ETC1 with alpha, 14 is 4 bits of alpha, 15 is 4 bits of grey, 16 is 4 bits of grey and 4 of alpha, 17 is 24 bits. Elsewhere 0x13 and 0x14 are DXT1, 0x17 and 0x18 are DXT5, 0x1F is BC5 or DXT5, and 0x2A and 0x2B are colours stored as brightness and two colour differences.

In 0x2A and 0x2B, after unpacking the blocks, alpha of the picture is brightness, green is the real alpha, red is the difference for red and blue the one for blue. They are changed to colours as in JPEG. The reader takes 123 and not 128 as the zero of the differences, as that looks better.

The pixels are in tiles on the 3DS and in the order of the graphics chip on the PlayStation 4 and the Switch.

## Open questions and notes

- The versions 0x9D and 0xA3 don't say which console they are for. Kuriimu2 asks the user.
- Scarlet reads format 14 on the 3DS as 4 bits of grey, Kuriimu2 as alpha.
- After 0x40 Scarlet skips 0x6C or 0xB4 bytes, depending on the number of mipmaps. Kuriimu2 skips 0x6C and then the list.
- Game Extractor reads the first number of the PC list as the size of the header, 24.

## Sources

- Date: [Wikipedia, Lost Planet: Extreme Condition](https://en.wikipedia.org/wiki/Lost_Planet:_Extreme_Condition): the version for the PC, whose files the readers know, came out in 2007. The game itself is from 2006
- [Kuriimu2, `MtTex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Capcom/plugin_mt_framework/Images/MtTex.cs)
- [`MtTexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Capcom/plugin_mt_framework/Images/MtTexSupport.cs)
- [Scarlet, `CapcomTEX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CapcomTEX.cs)
- [Game Extractor, viewer for Lost Planet](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARC_ARC_2_TEX_TEX.java)
