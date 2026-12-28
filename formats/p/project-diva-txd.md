---
id: project-diva-txd
name: "TXP texture set (Hatsune Miku: Project Diva)"
also_known_as: ["TXD", "MTXD", "TXI"]
kinds: ["texture"]
extensions: ["txd", "txi", "bin"]
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita", "PlayStation 4", "Windows"]
developers: ["Sega"]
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

# TXP texture set (Hatsune Miku: Project Diva)

The textures of the Hatsune Miku: Project Diva games. A set holds many textures, a texture holds its mipmaps or the sides of a cube, and each of these is a small record with its own size and format. From Project Diva F 2nd on the set is wrapped in a section named `MTXD`, in a file with the ending `.txd`. The names are in a second file, `.txi`.

## How to recognise it

A set begins with the text `TXP` and the byte 3. If numbers have the high byte first, the four bytes are turned round. In a `.txd` file the text `MTXD` comes before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MikuMikuLibrary](https://github.com/blueskythlikesclouds/MikuMikuLibrary) (Windows) | shows, exports and replaces the textures |
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_Project_Fiva_F_2nd_osd-txd.py) (Windows) | shows and converts `.txd` with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MikuMikuLibrary, [`TextureSet.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/TextureSet.cs), [`Texture.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/Texture.cs), [`SubTexture.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/SubTexture.cs) and [`TextureFormat.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/TextureFormat.cs)
- MikuMikuLibrary, [`Section.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/IO/Sections/Section.cs): the sections of the later games
- [Noesis plugin for Project Diva F 2nd](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_Project_Fiva_F_2nd_osd-txd.py)

## Samples

None recorded yet.

## Original software

- [Hatsune Miku: Project Diva F 2nd](https://archive.org/details/hatsunemikupjdf2ndntscps3) (Sega, 18 November 2014, PlayStation 3): the American version
- [Hatsune Miku: Project Diva F 2nd, another copy](https://archive.org/details/hatsune-miku-project-diva-f-2nd.-play-station-3) (PlayStation 3)

## Related formats

None known.

## Technical specification

All numbers have 4 bytes. The byte order is that of the console. The places count from the start of the record they are in.

| Record | Layout |
|---|---|
| set | `TXP` and 3, number of textures, a second number, then the place of each texture |
| texture | `TXP` and 4, or 5 for a cube, number of pictures, a number with the mipmaps in its lowest byte and the sides in the next one, then the place of each picture |
| picture | `TXP` and 2, width, height, format, number of the picture, size of the pixels, then the pixels |

The pictures of a cube go side by side: all mipmaps of the first side, then those of the second.

| Format | Pixels |
|---|---|
| 0 | 8 bits of alpha |
| 1 | 24 bits |
| 2 | 32 bits |
| 3 | 16 bits: 5, 6 and 5 |
| 4 | 16 bits: 5, 5, 5 and 1 of alpha |
| 5 | 16 bits: 4 for each part |
| 6, 7 | DXT1, without and with alpha |
| 8 | DXT3 |
| 9 | DXT5 |
| 10, 11 | BC4, BC5 |
| 12 | 8 bits of grey |
| 13 | 8 bits of grey, 8 of alpha |
| 15 | BC7 |
| 127 | BC6H |

A section of the later games has 32 bytes at the start: a name of 4 letters, the size with the sections inside, where the data begins (counted from the start of the section), 0x18000000 if the data has the high byte first, how deep it is nested, and the size of the data. These numbers have the low byte first. In a `.txd` file the set is the data of `MTXD`. In a `.txi` file the data of `MTXI` begins with the number of textures and the place of a list, counted from the start of the file. The list has a checksum and the place of the name for each texture. An empty section `EOFC` ends the file.

## Open questions and notes

- The Noesis plugin reads format 7 as DXT3 and has no 8.
- It reads the places in the set as numbers with the low byte first, although the names have the high byte first. So the textures it was made for have the low byte first.

## Sources

- Date: no source
- [`TextureSet.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/TextureSet.cs)
- [`Texture.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/Texture.cs)
- [`SubTexture.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/SubTexture.cs)
- [`TextureFormat.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Textures/TextureFormat.cs)
- [`Section.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/IO/Sections/Section.cs)
- [Noesis plugin for Project Diva F 2nd](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_Project_Fiva_F_2nd_osd-txd.py)
