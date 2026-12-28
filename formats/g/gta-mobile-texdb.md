---
id: gta-mobile-texdb
name: "Texture database (GTA mobile versions)"
also_known_as: ["TexDB"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["txt", "dat", "toc", "tmb", "sz"]
mime_types: []
platforms: ["Android", "iOS", "PlayStation 3"]
developers: ["Rockstar Games"]
first_released: "<=2015"
date_basis: "sourced limit: the data files of San Andreas 2.00 for Android are dated 26 January 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Texture database (GTA mobile versions)

Textures in the versions of Grand Theft Auto: Vice City and Grand Theft Auto: San Andreas for phones. They take the place of the [RenderWare TXD](../r/renderware-txd.md) files of the versions for computers. A database is a group of files with the same name, such as `gta3.txt`, `gta3.pvr.dat` and `gta3.pvr.toc`. The middle part stands for the kind of graphics chip.

## How to recognise it

The files have no signature. They are known by their names:

| File | Contents |
|---|---|
| `NAME.txt` | list of the textures, as text |
| `NAME.KIND.dat` | the pixels |
| `NAME.KIND.toc` | where each texture is in the `.dat` file |
| `NAME.KIND.sz` | lengths of the textures; not always there |
| `NAME.KIND.tmb` | small versions of the textures |

`KIND` is `dxt`, `etc`, `pvr`, `unc` or `ps3`.

## Versions and variants

The PlayStation 3 version of San Andreas uses the same files with big-endian numbers.

## What opens it

| Program | What it does |
|---|---|
| [MobileTexDBEditor](https://github.com/rod1onov98/MobileTexDBEditor) | shows and replaces the textures; does not show PVRTC and ETC |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`TextureDb.cpp`](https://github.com/rod1onov98/MobileTexDBEditor/blob/329297b5c58e52a8388db635596694cfbdc108cb/src/TextureDb.cpp) and [README](https://github.com/rod1onov98/MobileTexDBEditor/blob/329297b5c58e52a8388db635596694cfbdc108cb/README.md), MobileTexDBEditor
- [Texture Archive](https://www.grandtheftwiki.com/Texture_Archive), Grand Theft Wiki
- [File formats](https://gtamods.com/wiki/Category:File_Formats), GTAMods Wiki (not checked: the site refuses automated readers)

## Samples

- In the first item below, folder `Payload/gta3vc.app`: `gta3img.txt` (472,149 bytes), `gta3img.pvr.dat` (58,795,968 bytes), `gta3img.pvr.toc` and `gta3img.pvr.tmb`; the same for `menu`
- In the second item, folder `Payload/gta3sa.app`: `gta3.pvr.toc` (49,792 bytes), `gta3.pvr.tmb` and the files of `gta_int`, `cutscene`, `mobile` and `menu`

## Original software

- [Vice City 1.5.6](https://archive.org/details/gta_vice_city_1.5.6_ios_8.0), iOS
- [San Andreas 2.01](https://archive.org/details/gta-san-andreas-v-2.01), iOS
- [San Andreas 2.00, data files](https://archive.org/details/gta-san-andreas-v-2-00-cache), Android, January 2015
- [San Andreas 2.00](https://archive.org/details/gta_sa_android_apk_obb_by_eg), Android, program and data files
- [Vice City 1.07](https://archive.org/details/gta-vice-city.-7z), Android, program and data files

None of them was opened for this page.

## Related formats

- [RenderWare TXD](../r/renderware-txd.md): the textures of the older versions

## Technical specification

From MobileTexDBEditor. Numbers are little-endian, for `ps3` big-endian.

**The `.txt` file** has one line for each texture. It begins with the name in quotation marks. Properties follow, such as `width=256 height=256 png=… img=… mipmode=0 alphamode=0`. `png` and `img` are checksums in hexadecimal digits. A line with `affiliate=NAME` has no pixels and uses those of another texture. Other lines are kept as they are.

**The `.toc` file** has the length of the `.dat` file (4 bytes) and then the place of each texture in it (4 bytes each), in the order of the `.txt` file. A texture without pixels has −1. If the length is wrong, the game reads through the `.dat` file instead. A `.sz` file is made in the same way, with the number at offset 8 of each texture instead of its place.

**The `.dat` file** has the textures one after another:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | low 16 bits of the checksum of the name |
| 2 | 2 | pixel format |
| 4 | 2 | width |
| 6 | 2 | height in the low 15 bits. The highest bit is set if smaller sizes follow. For `ps3`: 2 × height, and the lowest bit is this flag |
| 8 | 4 | length of the pixels as stored + 4 |
| 12 | 4 | 0, or packed. The low 8 bits are then the control byte |
| 16 | | the pixels |

| Pixel format (hex) | Meaning |
|---|---|
| 1401 | red, green, blue, alpha, one byte each |
| 8033 | 16 bits, from the highest: 4 red, 4 green, 4 blue, 4 alpha |
| 8363 | 16 bits, from the highest: 5 red, 6 green, 5 blue |
| 83F0 | DXT1 |
| 83F3 | DXT5 |
| 8C02 | PVRTC |

These are the numbers that OpenGL uses. The first row is the upper one. DXT blocks are little-endian also for `ps3`. The smaller sizes come after the largest. With DXT they go on while width and height are both above 4, for `ps3` down to 1×1. The other formats always go down to 1×1.

**Packing.** The data are taken in units: 8 bytes for DXT1, 16 for DXT5, otherwise 4. If the next byte is not the control byte, one unit is copied. If it is, the byte after it is a count, and the unit after that is written so many times.

**Checksum.** Start with 0. For each byte, multiply by 33 and add the byte, in 32 bits. At the end add the number divided by 32.

## Open questions and notes

The `.tmb` files of `ps3` are built like the `.dat` file, with pictures of 8×8 pixels. For the phones they were not looked into.

## Sources

- Date: [GTA San Andreas 2.00, data files](https://archive.org/details/gta-san-andreas-v-2-00-cache)
- Date: no source
- [`TextureDb.cpp`](https://github.com/rod1onov98/MobileTexDBEditor/blob/329297b5c58e52a8388db635596694cfbdc108cb/src/TextureDb.cpp)
- [README](https://github.com/rod1onov98/MobileTexDBEditor/blob/329297b5c58e52a8388db635596694cfbdc108cb/README.md)
- [Texture Archive](https://www.grandtheftwiki.com/Texture_Archive)
- [File formats](https://gtamods.com/wiki/Category:File_Formats)
