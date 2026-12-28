---
id: ego-engine-erp
name: "EGO Engine resource package (ERP)"
also_known_as: ["ERPK", "EGO Engine Resources Package"]
kinds: ["document, catalogue or container", "texture"]
extensions: ["erp"]
mime_types: []
platforms: ["Windows"]
developers: ["Codemasters"]
first_released: "<=2015"
date_basis: "sourced limit: the oldest game that lists name with it is F1 2015, released in July 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "MIME type"]
---

# EGO Engine resource package (ERP)

Package of game data of Codemasters' EGO engine, used from about F1 2015 on. It holds the textures of cars and tracks beside models, settings and other resources. An open program shows and exchanges the textures.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `45 52 50 4B` | `ERPK` |
| 62 | `65 61 69 64 3A 2F 2F` | `eaid://`, the beginning of the first resource name |

TrID gives the same bytes, from 10 files.

## Versions and variants

The header has a version. The open tool knows the versions 0 to 4. They differ in the lines for the sections; see below.

## What opens it

| Program | What it does |
|---|---|
| [Ego ERP Archiver](https://petar.page/l/ego-eea-home) | open source, Windows: lists, exports and imports the resources; textures go to and from DDS |

## Documentation

- [Binary template `erp.bt`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/010%20Templates/erp.bt) by Petar Tasev: the layout of the package
- [`ErpFile.cs`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Archive/Erp/ErpFile.cs): the reader and writer of the same author
- [`ErpGfxSurfaceFormat.cs`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Archive/Erp/Data/ErpGfxSurfaceFormat.cs): the picture formats

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EGO engine PSSG](../e/ego-pssg.md): textures and models of the older games

## Technical specification

All numbers have the low byte first.

**Header, 56 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ERPK` |
| 4 | 2 | version |
| 6 | 2 | minor version |
| 8 | 8 | checksum |
| 16 | 8 | place of the list of resources |
| 24 | 8 | size of the list |
| 32 | 8 | place of the data |
| 40 | 8 | not used |
| 48 | 4 | number of resources |
| 52 | 4 | number of sections |

**One resource in the list**

1. Size, 32 bits.
2. Length of the name, 16 bits, then the name (`eaid://…`).
3. Type, 16 characters.
4. Version of the type, 32 bits. From version 4 on, 16 more bits of unknown meaning follow.
5. Number of sections, 8 bits, then the sections.
6. From version 3 on, 16 bytes of hash.

**One section**

1. Kind, four characters, such as `temp` or `mips`.
2. Place, 64 bits, counted from the place of the data.
3. Size, 64 bits.
4. From version 2 on, the alignment, 32 bits.
5. From version 3 on, the packing, 8 bits, and the packed size, 64 bits. `1` is zlib; `0` and everything from `80` hex up is not packed.

**Textures.** A resource of the type `GfxSRVResource` describes the picture and names a `GfxSurfaceRes`, which holds the pixels. Large sizes may stand in a section `mips`. The [format numbers](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Archive/Erp/Data/ErpGfxSurfaceFormat.cs) are:

| Number | Format |
|---|---|
| 15 | ABGR, 8 bits each |
| 52, 54 | DXT1, plain and sRGB |
| 55, 57 | DXT5, plain and sRGB |
| 62 | BC2 sRGB |
| 63, 65 | ATI1, ATI2 |
| 67 | BC6 |
| 69, 70 | BC7, plain and sRGB |

## Open questions and notes

- In F1 2016 and later, some large sizes of a texture stand in files of their own beside the package. The program puts both together in one DDS.

## Sources

- [TrID definition, `erp-ego`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/erp-ego.trid.xml)
- [F1 2015](https://en.wikipedia.org/wiki/F1_2015_%28video_game%29), Wikipedia: the date
- [Ego ERP Archiver, readme](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoErpArchiver/ReadME.html)
- [Binary template `erp.bt`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/010%20Templates/erp.bt)
- [`ErpFile.cs`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Archive/Erp/ErpFile.cs)
- [`ErpGfxSurfaceFormat.cs`](https://github.com/EgoEngineModding/Ego-Engine-Modding/blob/f3fe9ee0f6e8379c64bc4a29e1d1b586bba5d1c1/src/EgoEngineLibrary/Archive/Erp/Data/ErpGfxSurfaceFormat.cs)
