---
id: softimage-scene-scn
name: "Softimage scene and model (SCN, EMDL)"
also_known_as: ["Softimage SCN", "Softimage XSI scene"]
kinds: ["3D model or scene"]
extensions: ["scn", "emdl"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Softimage", "Autodesk"]
first_released: "2000"
date_basis: "Softimage XSI came out in August 2000 ([Wikipedia](https://en.wikipedia.org/wiki/Autodesk_Softimage))"
registry_ids:
  just_solve: "Softimage_SCN"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Softimage scene and model (SCN, EMDL)

The scene (`.scn`) and single model (`.emdl`) as the 3D animation program Softimage XSI saves them, from its first version of 2000 to the last release of 2015. The file is a small file system in one file (Microsoft's Compound File), whose streams hold the objects of the scene with their operators. The maker did not publish the inside. What is known comes from people who compared files. The exchange format of the same program is [Softimage dotXSI (XSI)](../s/softimage-dotxsi.md).

## How to recognise it

- `D0 CF 11 E0 A1 B1 1A E1` at 0, the start of every Compound File; many other formats start this way.
- In it, a storage `TLShell` with `Objects`, `Sources`, `Clips` and others, and a stream `Version`.
- Streams named `Objects` start with `IGAM`.

## Versions and variants

| Program | What readers report |
|---|---|
| XSI 1.x | meshes in nested `BMSH` chunks; materials as embedded shaders |
| XSI 2.x to 4.x | meshes as compact numbers in sequence; materials are objects in the stream of the model |
| Softimage 6 to 2015 | meshes as arrays; materials as trees of shaders in `TLShell/Shader Definitions` |

`.emdl` has the same structure and holds one model instead of a scene.

## What opens it

| Program | What it does |
|---|---|
| Softimage | up to the 2015 release (closed program, no longer sold) |
| [Silica](https://github.com/whoisit/silica) | add-on for Blender, reads scenes of Softimage 6 to 2015 |
| [Blender_XSI](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/README.md) | extension for Blender 5.2; builds on Silica's reader and adds files of XSI 1.x to 4.x |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on the native files](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/native-format.md) and [list of open questions](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/unknowns.md) in the repository of Blender_XSI. These are the most detailed texts found.
- [Softimage SCN](http://fileformats.archiveteam.org/wiki/Softimage_SCN) at Just Solve.

## Samples

None recorded yet.

## Original software

Autodesk no longer offers Softimage.

## Related formats

- [Softimage dotXSI (XSI)](../s/softimage-dotxsi.md): the exchange format. Just Solve calls `.scn` its binary version, but the two are built quite differently, and dotXSI has a binary version of its own.

## Technical specification

This is a summary of the notes named above. All numbers are little-endian.

### Streams

| Path | Contents |
|---|---|
| `Version` | text, for example `0030` |
| `TLShell/VersionInfo` | list of the program versions that saved the file, UTF-16 |
| `TLShell/Objects/Scene.Root/Objects` | the root of the scene |
| `TLShell/Objects/Scene.Root/Scene.Models/InternalModelN/Objects` | one for each model |
| `GUIDS`, beside each `Objects` | table of the 16-byte class and parameter identifiers used in that stream |
| `TLShell/Sources` | image files and movements that the scene uses |
| `TLShell/Clips` | image clips |

### Compact numbers

Whole numbers and floating-point numbers are packed. The first byte tells the width.

| High four bits of the first byte | Whole number without sign |
|---|---|
| F | 4 bits, in the same byte |
| E | 12 bits, one more byte |
| D | 20 bits, two more bytes |
| C | 28 bits, three more bytes |

The lower four bits of the first byte are the lowest bits of the number. Older files also have 9, 8, 7 and A as first four bits, for numbers with a sign (12, 20, 28 and 4 bits). A number isn't always written in its shortest form.

| First byte | Floating-point number |
|---|---|
| FF, FE, FD | 0, 1, -1 |
| FC | 64-bit floating point follows |
| FB | 32-bit floating point follows |
| FA, F9, F8 | whole number with sign of 32, 16 or 8 bits follows |

### Objects

After `IGAM` and a root block come sized blocks: a marker byte, a 32-bit size, the byte 3, the number of the object (compact), a 16-bit class and a 16-bit base number for parameters. Class and parameter numbers are positions in the table `GUIDS`. Inside stand records with parameters, and references to other objects by their number. Which marker byte stands for what changes from stream to stream.

### Animation curves

A curve stores its keys as 60 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | time in seconds, 64-bit floating point |
| 8 | 8 | value |
| 16 | 8 | value again |
| 24 | 8 | time of the left handle |
| 32 | 8 | value of the left handle |
| 40 | 8 | time of the right handle |
| 48 | 8 | value of the right handle |
| 56 | 4 | 1 constant, 2 linear, 3 cubic |

### Skins

The weights are a matrix of bones by points, in percent, as runs: a compact number whose upper part (from bit 16) says how many cells to skip and whose lower 16 bits say how many 32-bit floating-point numbers follow. The bind matrix of a bone is 4 by 4 compact numbers with the translation in the last row.

### Meshes and texture coordinates

The layout differs between versions and is only partly understood; the notes named above give the tables for XSI 1.x and 3.x.

## Open questions and notes

- Objects that were never frozen are stored as a basic shape and a list of operators. A reader has to repeat the program's modelling steps to get the mesh. The open readers do that only for simple cases.
- Both open readers are from 2026 and the second is built on the first, so they don't confirm each other. Silica's README says that it was inspired by a video about rebuilding a 3D program with AI; whether its own code was written that way isn't stated.
- Not known: constraints, the mixer's clips, and much of the meshes' flags.

## Sources

- [Blender_XSI, records.py](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/src/io_scene_softimage/native_scn/records.py)
- [Wikipedia, Autodesk Softimage](https://en.wikipedia.org/wiki/Autodesk_Softimage)
- [Notes on the native files](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/native-format.md)
- [list of open questions](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/unknowns.md)
- [Softimage SCN](http://fileformats.archiveteam.org/wiki/Softimage_SCN)
