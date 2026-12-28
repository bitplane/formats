---
id: ubiart-ckd
name: "UbiArt CKD texture"
also_known_as: ["TEX", "tga.ckd", "png.ckd", "UbiArt Framework texture"]
kinds: ["texture"]
extensions: ["ckd"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360", "Wii U", "Nintendo Switch"]
developers: ["Ubisoft"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# UbiArt CKD texture

Textures of games made with the UbiArt Framework, a set of tools by Ubisoft, such as Rayman Legends and the Just Dance games. A header in front is the same on all systems. After it comes a complete texture file of the system in question.

## How to recognise it

The bytes at offset 4 are `TEX` and a zero. Names often end in `.tga.ckd` or `.png.ckd`.

## Versions and variants

| System | What follows the header |
|---|---|
| Windows | [DirectDraw Surface](../d/directdraw-surface.md) |
| PlayStation 3 | [PlayStation 3 GTF](../p/playstation-3-gtf.md) |
| Wii U | [GTX (Wii U)](../w/wii-u-gtx.md) |
| Nintendo Switch | [XTX (Nintendo Switch)](../s/switch-xtx.md) |
| Xbox 360 | the description of the texture for the graphics chip (52 bytes), then the pixels |

Rayman Origins, the first game with these tools, has no header in front.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the Windows textures of Rayman Legends |
| [BinarySerializer.UbiArt](https://github.com/BinarySerializer/BinarySerializer.UbiArt) | a library for the files of these games; reads all fields of the header |
| [JustDanceTools](https://github.com/WodsonKun/JustDanceTools) | makes such files from PNG pictures for five systems |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_IPK_CKD_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IPK_CKD_TEX.java)
- BinarySerializer.UbiArt: [`TextureCooked.cs`](https://github.com/BinarySerializer/BinarySerializer.UbiArt/blob/94226b890a3af4f4a902afc417b42adc5a8706e5/src/DataTypes/Texture/TextureCooked.cs)
- JustDanceTools: [`ubiart.py`](https://github.com/WodsonKun/JustDanceTools/blob/d2fda50be123789ef27dd9c1b2c60eb1ad504e64/%5BTEXT%5D%20TextureConverter/bin/libs/ubiart.py)

## Samples

- Attachments of a [forum topic about `.tga.ckd` files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Ubisoft%20.tga.ckd%20.png.ckd%20-%20any%20help_11797.md): [`tga-png-x360-ckd.zip`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/7668_tga-png-x360-ckd.zip) (192,368 bytes) and [`jd5-tga-ckd.zip`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/7693_jd5-tga-ckd.zip) (176,985), the second from Just Dance 2014, both for the Xbox 360

## Original software

- [Rayman Legends](https://archive.org/details/redump_disc_91900), Ubisoft, 2013, PlayStation 3, disc image
- [Rayman Origins, demo](https://archive.org/details/rayman-origins-demo_202107), Windows (808,258,048 bytes)
- [UbiArt editor](https://archive.org/details/jd21-prototype-ubiart-editor): the tools themselves, with a prototype of Just Dance 2021

## Related formats

None known.

## Technical specification

All numbers of the header have the high byte first, also on Windows.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | `TEX` and a zero |
| 8 | 4 | place of the texture, which is the length of the header |
| 12 | 4 | length of the texture |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 2 | depth |
| 22 | 1 | bits per pixel |
| 23 | 1 | use: 0 general, 1 light from behind, 2 the same with a glow of its own |
| | 4 | only in versions 16 and 17: not known |
| | 4 | memory needed |
| | 4 | length without packing |
| | 4 | number of solid pixels |
| | 4 | number of pixels that are holes |
| | 4 | only from version 11 on: checksum of the settings |
| | 1, 1 | what happens at the edge, sideways and up and down |
| | 2 | not used |
| | 4 | only from version 11 on: which channel holds which colour |

In version 9 the header has 44 bytes. The last field has one byte for each of opacity, red, green and blue, in this order: 0 takes the opacity, 1 red, 2 green, 3 blue, 4 is always 0 and 5 always 255. The usual value is `00 01 02 03`.

## Open questions and notes

- JustDanceTools writes fixed values for width, height and length, whatever the picture is. So the games it is made for don't seem to need them.
- Its headers for the Wii U and the Switch are the same.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rayman_Legends>
- [`Viewer_IPK_CKD_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IPK_CKD_TEX.java)
- [`TextureCooked.cs`](https://github.com/BinarySerializer/BinarySerializer.UbiArt/blob/94226b890a3af4f4a902afc417b42adc5a8706e5/src/DataTypes/Texture/TextureCooked.cs)
- [`ubiart.py`](https://github.com/WodsonKun/JustDanceTools/blob/d2fda50be123789ef27dd9c1b2c60eb1ad504e64/%5BTEXT%5D%20TextureConverter/bin/libs/ubiart.py)
