---
id: nintendo-3ds-bch
name: "Nintendo 3DS binary CTR H3D (BCH)"
also_known_as: ["BCH", "CTR H3D", "H3D"]
kinds: ["3D model or scene", "texture", "animation"]
extensions: ["bch"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "<=2016"
date_basis: "sourced limit: the reader SPICA was begun in October 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Nintendo 3DS binary CTR H3D (BCH)

A container for the graphics of Nintendo 3DS games: models, materials, textures, lights, cameras, scenes and animations. It is made to be loaded in one piece and used where it lies. For that reason meshes and textures are described by the very commands that the program sends to the graphics chip.

## How to recognise it

The bytes `BCH` and a zero byte at the beginning.

## Versions and variants

The byte at offset 4 is the version that a reader has to know at least. From 0x21 on the header has two more fields, and below 8 it is shorter; the lists of block kinds in the relocation table shift as well.

## What opens it

| Program | What it does |
|---|---|
| SPICA | open-source viewer and converter for 3DS models |
| Kuriimu2 | open-source editor; textures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [H3DHeader.cs of SPICA](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DHeader.cs), [H3D.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3D.cs), [H3DRelocator.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DRelocator.cs), [H3DSection.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DSection.cs): header, lists and relocation
- [H3DModel.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Model/H3DModel.cs) and [H3DMesh.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Model/Mesh/H3DMesh.cs) of SPICA: models
- [H3DTexture.cs of SPICA](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Texture/H3DTexture.cs)
- [Bch.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bch.cs) and [BchSupport.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/BchSupport.cs) of Kuriimu2: header and textures

## Samples

None recorded yet.

## Original software

- [Mario Kart 7](https://archive.org/details/mario-kart-7-usa-en-fr-es-rev-1-decrypted.-3ds) (Nintendo, Nintendo 3DS), American. Changed copy: decrypted; no unchanged copy was found
- [Animal Crossing: New Leaf](https://archive.org/details/3-ds-0493-animal-crossing-new-leaf-usa.-3ds) (Nintendo, Nintendo 3DS), American
- [Fire Emblem Awakening](https://archive.org/details/fire-emblem-awakening-legit-cia) (Nintendo 3DS)

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [CGFX graphics container (Nintendo 3DS)](../n/nintendo-3ds-cgfx.md): another container for the same console

## Technical specification

All numbers are little-endian.

| Size | Field |
|---|---|
| 4 | `BCH`, zero |
| 1 | oldest version that can read the file |
| 1 | newest version |
| 2 | version of the converter |
| 4 | offset of the contents |
| 4 | offset of the strings |
| 4 | offset of the commands |
| 4 | offset of the raw data |
| 4 | only from version 0x21: offset of the extended raw data |
| 4 | offset of the relocation table |
| 4 | length of the contents |
| 4 | length of the strings |
| 4 | length of the commands |
| 4 | length of the raw data |
| 4 | only from version 0x21: length of the extended raw data |
| 4 | length of the relocation table |
| 4 | length of the data that is not stored but set aside |
| 4 | length of the commands that are not stored but set aside |
| 2 | from version 8: flags |
| 2 | from version 8: number of addresses |

Relocation. All pointers in the file count from the start of their own block. Each entry of the relocation table, 32 bits, names one pointer that has to be made absolute:

| Bits | Meaning |
|---|---|
| 0 to 24 | place of the pointer in its block, in units of 4 bytes; in bytes if the target is the block of strings |
| 25 to 28 | kind of block that it points to |
| 29 to 31 | kind of block that it stands in |

Kinds: 0 contents, 1 strings, 2 commands, 3 commands as source, 4 raw data, 5 texture, 6 corners, 7 indices of 16 bits, 8 indices of 8 bits, 9 to 13 the same five for the extended raw data. In versions 8 to 0x20 the kinds from 6 on are one lower in the file; below version 7 those from 3 on are one higher. A pointer to 16-bit indices also gets its highest bit set.

The contents begin with 15 lists: models, materials, shaders, textures, look-up tables, lights, cameras, fogs, and then the animations of skeletons, materials, visibility, lights, cameras and fogs, and scenes. Each list has its values and a search tree of the names.

A mesh has a material number, flags, a node number and a sort key, then commands for the graphics chip, its parts and a centre. The commands say where the corners lie, how many bytes one takes and which fields it has: signed byte, byte, 16-bit number or float, one to four of each. The first names of fields are position, normal, tangent, colour, three texture positions, bone numbers and bone weights. Scales for them and the shift for positions are constants of the shader, set by the same commands.

A texture has three sets of commands, one for each texture unit, its format, the number of picture sizes and its name. Width, height and address are in the commands. Formats: 0 RGBA8, 1 RGB8, 2 RGBA5551, 3 RGB565, 4 RGBA4, 5 LA8, 6 two channels of 8 bits, 7 L8, 8 A8, 9 LA4, 10 L4, 11 A4, 12 ETC1, 13 ETC1 with alpha. Pixels lie in blocks of 8 by 8.

## Open questions and notes

SPICA and Kuriimu2 agree on the header and on the numbers of the texture formats. SPICA treats version 7 like the newest ones in the numbering of the kinds; that was not checked against a file.

## Sources

- [H3DHeader.cs of SPICA](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DHeader.cs)
- [H3D.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3D.cs)
- [H3DRelocator.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DRelocator.cs)
- [H3DSection.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/H3DSection.cs)
- [H3DModel.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Model/H3DModel.cs)
- [H3DMesh.cs](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Model/Mesh/H3DMesh.cs)
- [H3DTexture.cs of SPICA](https://github.com/gdkchan/SPICA/blob/82acbd63695e4ef8b95a92ce884f25ec1044788f/SPICA/Formats/CtrH3D/Texture/H3DTexture.cs)
- [Bch.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bch.cs)
- [BchSupport.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/BchSupport.cs)
