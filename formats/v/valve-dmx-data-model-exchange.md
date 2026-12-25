---
id: valve-dmx-data-model-exchange
name: "Valve DMX (Data Model Exchange)"
also_known_as: ["Data Model Exchange", "Data Model eXchange", "Datamodel"]
kinds: ["3D model or scene", "animation"]
extensions: ["dmx"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Valve"]
first_released: "<=2012"
date_basis: "sourced limit: Source Filmmaker, one of the programs that use it, came out in 2012; the games that use the older encodings are from before that"
registry_ids:
  just_solve: "DMX_model"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date"]
---

# Valve DMX (Data Model Exchange)

DMX is the general data file of Valve's Source engine and its tools. A file is a set of elements with named attributes; an attribute can be a number, a text, a matrix, an array or a reference to another element. What the elements mean depends on the use: models and animations that go to the model compiler, sessions of Source Filmmaker, particle effects. For models it came after [SMD](../v/valve-studiomdl-data-smd.md).

## How to recognise it

- The file begins with a line of text: `<!-- dmx encoding binary 5 format model 18 -->`. The words after "encoding" are the way of writing and its version, those after "format" the kind of content and its version.
- Older files begin with `<!-- DMXVersion`, followed by one name such as `binary_v2` or `keyvalues2_v1`.

## Versions and variants

Two things have a version: the encoding, that is how elements are written, and the format, that is what elements mean.

| Encoding | Form |
|---|---|
| `binary` 1 to 5, and 9 | binary, described below |
| `keyvalues2` 1 to 4 | text; an element that only one place uses is written inside that place |
| `keyvalues2_flat` | text; all elements stand at the outer level |
| `xml`, `xml_flat` | named in Valve's list of old headers |

The list of Blender Source Tools says which versions of the model format go with which game:

| Programs | Binary encoding | Model format |
|---|---|---|
| Source SDK 2007 and 2009, Half-Life 2, Team Fortress 2, Garry's Mod | 2 | 1 |
| Left 4 Dead 2 | 4 | 15 |
| Alien Swarm, Portal 2, Source Filmmaker | 5 | 18 |
| Source 2: Dota 2, SteamVR, Half-Life: Alyx, Counter-Strike 2 | 9 | 22 |

## What opens it

| Program | What it does |
|---|---|
| Blender Source Tools | Blender add-on; opens and writes models and animations, text and binary |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The add-on's module for the general file, with all encodings up to 9: [datamodel.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/datamodel.py); what the elements of a model mean: [import_smd.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/import_smd.py); games and versions: [utils.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/utils.py)
- Valve's own list of attribute types: [dmattributetypes.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/datamodel/dmattributetypes.h); names of the encodings: [idatamodel.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/datamodel/idatamodel.h) and [dmxloader.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/dmxloader/dmxloader.h)
- Just Solve has a short entry: [DMX model](http://fileformats.archiveteam.org/wiki/DMX_model)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md) – the older text form for models and animations
- [Source engine model (MDL)](../v/valve-source-model-mdl.md) – the compiled model of the same engine

## Technical specification

**Binary.** Numbers are little-endian. The heading line ends with a line feed and a zero byte. Then:

1. Only in version 9: a 32-bit count of blocks with attributes that belong to the file as a whole.
2. A list of all texts that are used as names, each ended by a zero byte. Version 1 has no list. The count has 16 bits in versions 2 and 3, and 32 bits from version 4. An index into the list has 16 bits up to version 4 and 32 bits from version 5; −1 is no text.
3. A 32-bit count of elements, then a head for each: its type (index into the list), its name (index from version 4, before that a text ended by zero) and a GUID of 16 bytes.
4. For each element, in the same order: a 32-bit count of attributes; for each one its name (index), one byte for the type, and the value.

| Type | Value |
|---|---|
| 1 | element: 32-bit place in the list of elements, from 0; −1 none; −2 an element outside the file, whose GUID follows as text |
| 2 | 32-bit whole number |
| 3 | 32-bit float |
| 4 | true or false, 1 byte |
| 5 | text; an index from version 4, else written in place |
| 6 | block of bytes with a 32-bit length |
| 7 | versions 1 and 2: 16-byte identifier; from version 3: time, a 32-bit count of 1/10000 seconds |
| 8 | colour, 4 bytes red, green, blue, alpha |
| 9, 10, 11 | 2, 3 or 4 floats |
| 12 | three angles, floats |
| 13 | quaternion, floats in the order x, y, z, w |
| 14 | matrix of 16 floats |
| 15 to 28 | array of type 1 to 14: a 32-bit count, then the values |

Texts in an array are always written in place. In version 9 type 15 is a 64-bit whole number and 16 a byte, and arrays have the number of their type plus 32.

**Model.** The root has `skeleton`, `model` and, with movement, `animationList`.

- `skeleton` is a DmeModel. Its `axisSystem.upAxis` tells which axis points up (1 is x, 2 is y, 3 is z). `children` holds the tree of bones (DmeJoint) and parts (DmeDag), each with a `transform` of `position` and `orientation`.
- The shape of a part is a DmeMesh. Its `currentState` holds pairs of lists such as `positions` and `positionsIndices`, the second one with an entry for each corner. From model format 22 the names are like `position$0`, `normal$0`, `blendweights$0`, `blendindices$0`.
- `faceSets` has one entry for each material: `material.mtlName`, and `faces`, a list of corner numbers in which −1 ends a face. A face can have more than three corners.
- `jointWeights` and `jointIndices` have `jointCount` values for each vertex.
- `deltaStates` holds shapes for faces and other changes of form, as differences for the vertices they name.

**Animation.** `animationList.animations` has a frame rate, a `timeFrame` (start, duration, offset, scale) and `channels`. A channel names an element and one of its attributes, `position` or `orientation`; its `log` has lists of times and values.

## Open questions and notes

- Only the parts of Valve's code that name types and encodings were read; the description of the bytes comes from the add-on. Other readers of the general file exist, for example dmxpp and dmxparser; they were not opened.
- Element names for particles and Source Filmmaker sessions are not described here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Source_Filmmaker>
- [datamodel.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/datamodel.py)
- [import_smd.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/import_smd.py)
- [utils.py](https://github.com/Artfunkel/BlenderSourceTools/blob/3d5fd9bf681547d86fa369715a0e8dd6013edcb7/io_scene_valvesource/utils.py)
- [dmattributetypes.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/datamodel/dmattributetypes.h)
- [idatamodel.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/datamodel/idatamodel.h)
- [dmxloader.h](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/dmxloader/dmxloader.h)
- [DMX model](http://fileformats.archiveteam.org/wiki/DMX_model)
