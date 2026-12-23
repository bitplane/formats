---
id: rage-texture-dictionary
name: "RAGE texture dictionary"
also_known_as: ["WTD", "YTD", "XTD", "CTD"]
kinds: ["texture"]
extensions: ["wtd", "xtd", "ctd", "ytd", "dtd", "otd"]
mime_types: []
platforms: ["Windows", "Xbox 360", "PlayStation 3", "Xbox One", "PlayStation 4"]
developers: ["Rockstar Games"]
first_released: "2008"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grandTheftAuto5TextureDictionary"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# RAGE texture dictionary

Collections of textures in the later Grand Theft Auto games, from Grand Theft Auto IV on, and in Red Dead Redemption 2. RAGE is the game engine of Rockstar Games. The older games of the series used [RenderWare TXD](../r/renderware-txd.md).

## How to recognise it

| Beginning | Game |
|---|---|
| `52 53 43 05` (`RSC` and the byte 5) | Grand Theft Auto IV. The next 4 bytes are 8 for a Windows texture file and 7 for an Xbox 360 one |
| `52 53 43 37` (`RSC7`) | Grand Theft Auto V |

Models and other files of these games begin in the same way.

## Versions and variants

The first letter of the extension stands for the machine:

| Extension | Machine |
|---|---|
| `.wtd` | Windows, 32-bit |
| `.xtd` | Xbox 360 |
| `.ctd` | PlayStation 3 |
| `.ytd` | Windows, 64-bit |
| `.dtd` | Xbox One |
| `.otd` | PlayStation 4 |

## What opens it

| Program | What it does |
|---|---|
| [rage-rpf](https://docs.rs/crate/rage-rpf/0.5.1/source/src/ytd.rs) (Rust library) | reads the `.ytd` files of Grand Theft Auto V and saves the textures as DDS |
| [SparkIV](https://github.com/ahmed605/SparkIV) (open source, C#) | opens and changes the `.wtd` files of Grand Theft Auto IV |
| [OpenIV](https://openiv.com/) | shows the textures; free, not open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Grand Theft Wiki: texture archive](https://www.grandtheftwiki.com/Texture_archive), an overview without a layout
- [SparkIV: source of the texture reader](https://github.com/ahmed605/SparkIV/blob/master/SRC/RageLib/Textures/Resource/TextureInfo.cs), for `.wtd`
- [rage-rpf: ytd.rs](https://docs.rs/crate/rage-rpf/0.5.1/source/src/ytd.rs), for `.ytd`

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [RenderWare TXD](../r/renderware-txd.md): the format of the older games
- [DDS](../d/directdraw-surface.md)

## Technical specification

Worked out from the source of SparkIV (`.wtd`) and rage-rpf (`.ytd`). Numbers have the low byte first.

A file is a short header and then packed data. Unpacked, the data has two parts. The first ("system") has the lists and the second ("graphics") has the pixels. Pointers that begin with the hexadecimal digit 5 go to the first part, and those with 6 to the second.

| Header | `.wtd` | `.ytd` |
|---|---|---|
| 0 | `RSC`, 5 | `RSC7` |
| 4 | 8, the kind of file | a version, not used by the reader |
| 8 | sizes of both parts, as bit fields | size of the first part, as bit fields |
| 12 | the packed data, which begins `78 DA` (zlib) | size of the second part |
| 16 | | the packed data (deflate) |

The first part begins with the dictionary, and each texture has a record:

| Field | `.wtd` | `.ytd` |
|---|---|---|
| pointer to the name hashes | 16 | 32 |
| number of hashes | 20 (2 bytes) | 40 |
| pointer to the list of textures | 24 | 48 |
| **In a record:** pointer to the name | 20 | 40 |
| width and height, 2 bytes each | 28, 30 | 80, 82 |
| pixel format | 32 | 88 |
| bytes in a row | 36 | 86 |
| number of sizes | 39 | 93 |
| pointer to the pixels | 72 | 112 |

The pixel format is a code of Direct3D, such as `DXT1`, `DXT3`, `DXT5`, 21 for 32-bit colour or 50 for grey. `.ytd` also has `ATI1`, `ATI2` and `BC7`. The smaller sizes follow the full picture.

## Open questions and notes

The files for the consoles are not covered by these readers, except that SparkIV knows the header of the Xbox 360 files, which can have the high byte first and use another packing (LZX).

## Sources

- Date: <https://en.wikipedia.org/wiki/Grand_Theft_Auto_IV> (the game came out in 2008)
- <https://www.grandtheftwiki.com/Texture_archive>
- <https://docs.rs/crate/rage-rpf/0.5.1/source/src/ytd.rs>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Grand Theft Auto 5 Texture Dictionary` (23 files)
- <https://github.com/ahmed605/SparkIV/blob/master/SRC/RageLib/Textures/Resource/TextureInfo.cs> and [Header.cs](https://github.com/ahmed605/SparkIV/blob/master/SRC/RageLib/Textures/Resource/Header.cs)
- [SparkIV: ResourceHeader.cs](https://github.com/ahmed605/SparkIV/blob/master/SRC/RageLib/Common/Resources/ResourceHeader.cs)
