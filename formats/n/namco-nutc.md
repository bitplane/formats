---
id: namco-nutc
name: "Namco texture for the GameCube (NUTC)"
also_known_as: ["NUTC", "Namco Universal Texture"]
kinds: ["texture"]
extensions: ["nut"]
mime_types: []
platforms: ["GameCube", "Wii"]
developers: ["Namco"]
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
needs: ["date", "samples"]
---

# Namco texture for the GameCube (NUTC)

One or more textures from games for the GameCube and the Wii. The makers of the tools take it for a format of Namco. The later [NUT packages](../n/nut-ntp3-ntwu.md) for the PlayStation 3 and the Wii U have a very similar header.

## How to recognise it

Begins with `4E 55 54 43`, the text `NUTC`. The next two bytes are `80 02`. The ending is `.nut`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Rainbow](https://github.com/marco-calautti/Rainbow) (Windows) | shows the textures and exports them as PNG |
| [DolphinTextureExtraction-tool](https://github.com/Venomalia/DolphinTextureExtraction-tool) | takes the textures out of the files of a game |

This comes from the source of the two programs. No files have been opened to test it.

## Documentation

- [Rainbow: NUT File Format](https://github.com/marco-calautti/Rainbow/wiki/NUT-File-Format): a description of the layout
- Rainbow, [`NUTTexture.Serializer.cs`](https://github.com/marco-calautti/Rainbow/blob/51bb1834181c474893bdfbd810e3a45fe6397914/Rainbow.ImgLib/ImgLib/Formats/Implementation/NUTTexture.Serializer.cs) and [`NamcoTexture.Serializer.cs`](https://github.com/marco-calautti/Rainbow/blob/51bb1834181c474893bdfbd810e3a45fe6397914/Rainbow.ImgLib/ImgLib/Formats/Implementation/NamcoTexture.Serializer.cs)
- DolphinTextureExtraction-tool, [`NUTC.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/NUTC.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NUT texture package (NTP3, NTWU, NTWD, NTXR)](../n/nut-ntp3-ntwu.md): the later kinds

## Technical specification

The high byte comes first. The file has a header of 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NUTC` |
| 0x04 | 2 | version, 0x8002 |
| 0x06 | 2 | number of textures |
| 0x08 | 24 | zeros |

Then come the textures, one after the other. Places count from the start of each:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the whole texture |
| 0x04 | 4 | size of the palette |
| 0x08 | 4 | size of the picture |
| 0x0C | 2 | size of this header |
| 0x0E | 2 | number of colours, 0 without a palette |
| 0x10 | 1 | 0 |
| 0x11 | 1 | number of mipmaps, the full picture included |
| 0x12 | 1 | format of the palette |
| 0x13 | 1 | format of the pixels |
| 0x14 | 2 | width |
| 0x16 | 2 | height |
| 0x18 | 24 | settings for the graphics chip |
| 0x30 | | more data, up to the size of the header |

The picture follows the header, and the palette follows the picture. Each mipmap is half as wide and half as high as the one before. Pictures with a palette have none.

| Palette | Colours |
|---|---|
| 0 | no palette |
| 1 | RGB565 |
| 2 | RGB5A3 |
| 3 | IA8: grey and alpha |

| Pixels | Kind |
|---|---|
| 3 | RGBA, 32 bits |
| 4 | CMPR, the DXT1 of the GameCube |
| 5 | numbers of 4 bits into the palette |
| 6 | numbers of 8 bits into the palette |
| 10 | I8: grey |
| 11 | IA8: grey and alpha |

## Open questions and notes

- One of the readers also takes palette format 11 as IA8, but its author wasn't sure.
- Lists of file endings give `.nut` for the game Star Fox: Assault. No opened source confirms that its files are of this kind.

## Sources

- Date: no source
- [Rainbow: NUT File Format](https://github.com/marco-calautti/Rainbow/wiki/NUT-File-Format)
- [`NUTTexture.Serializer.cs`](https://github.com/marco-calautti/Rainbow/blob/51bb1834181c474893bdfbd810e3a45fe6397914/Rainbow.ImgLib/ImgLib/Formats/Implementation/NUTTexture.Serializer.cs)
- [`NamcoTexture.Serializer.cs`](https://github.com/marco-calautti/Rainbow/blob/51bb1834181c474893bdfbd810e3a45fe6397914/Rainbow.ImgLib/ImgLib/Formats/Implementation/NamcoTexture.Serializer.cs)
- [`NUTC.cs`](https://github.com/Venomalia/DolphinTextureExtraction-tool/blob/2b9619ced977277ad0be11dae7a1e13c031df822/lib/AuroraLip/Texture/Formats/NUTC.cs)
- Developer: Rainbow's description calls it a special version of a format "supposedly developed by Namco"; Switch Toolbox names the later kind "Namco Universal Texture Container", [`NUT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUT.cs)
