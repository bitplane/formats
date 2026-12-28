---
id: atlus-gap
name: "GAP animation (Atlus)"
also_known_as: ["GFS0", "GMD animation"]
kinds: ["animation"]
extensions: ["gap"]
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita"]
developers: ["Atlus"]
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
needs: ["date", "samples", "versions"]
---

# GAP animation (Atlus)

Movements for the 3D characters in games of Atlus from Persona 5 on, such as Persona 4: Dancing All Night. The models are in GMD files, which can also have animations in them. A GAP file has many movements for one character.

## How to recognise it

In the files that GFD Studio reads, the first four bytes are `GFS0`, or `0SFG` if the numbers are little-endian. TrID has three sample files that start with `GAP4`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GFD Studio](https://github.com/tge-was-taken/GFD-Studio) | shows the models and animations, and replaces animations with FBX files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GAP](https://amicitia.miraheze.org/wiki/GAP), Amicitia Wiki: the games and the tools
- [`ResourceFileHeader.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/IO/ResourceFileHeader.cs), [`AnimationPack.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationPack.cs), [`Animation.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/Animation.cs), [`AnimationController.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationController.cs), [`AnimationLayer.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationLayer.cs) and [`KeyType.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/KeyType.cs), GFD Studio
- [TrID's list](https://mark0.net/soft-trid-deflist-g.html)

## Samples

None recorded yet.

## Original software

- [Persona 5, test version](https://archive.org/details/Persona5-Dec4th2015-ZeroSectorErrors), 4 December 2015, for the PlayStation 3
- [Persona 4: Dancing All Night, test version](https://archive.org/details/persona-4-dancing-all-night-prototype-vci), June 2015, for the PlayStation Vita

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From GFD Studio. Numbers are big-endian, in files that start with `0SFG` little-endian. Counts and flags have 4 bytes. Text is its length (2 bytes) and the letters in Shift-JIS. A checksum (4 bytes) follows if the text is not empty and the version is above 1080000 (hex).

The header has 16 bytes: the signature, the version, a number for the kind of contents, and 0.

**Pack**

| Contents |
|---|
| flags, only if the version is above 1104950 (hex) |
| number of animations, then the animations |
| number of blend animations, which are added to others, then these |
| if bit 2 of the flags is set: four more animations, each with a float after it |

**Animation**

| Contents |
|---|
| flags, only if the version is above 1104110 (hex) |
| length in time (float) |
| number of controllers, then the controllers |
| if bit 28 is set: number of effects, then each effect and its name |
| if bit 29 is set: four animations, each with a float after it |
| if bit 31 is set: a number, a name and a layer |
| if bit 30 is set: box around the movement: largest x, y, z, smallest x, y, z (floats) |
| if bit 25 is set: speed (float) |
| if bit 23 is set: list of free properties |

**Controller**: what it moves (2 bytes: 1 bone, 2 material, 3 camera, 4 shape), its number (4 bytes), its name, the number of layers, the layers.

**Layer**: kind of key (4 bytes), number of keys, the time of each key (floats), the keys. For the kinds with half floats come then a scale for the positions and one for the sizes, each with x, y and z as floats.

| Kind | Key |
|---|---|
| 1 | position (x, y, z), rotation (x, y, z, w), floats |
| 2 | position, rotation, size (x, y, z), floats |
| 3, 6, 7, 8, 14 | x, y, z, floats |
| 4, 10 | rotation, floats |
| 5, 9, 11, 12, 15, 16, 23, 24, 25, 29, 30 | one float |
| 13, 20, 21, 36 | five floats |
| 17 | as 2, then one byte |
| 18 | three floats, one byte |
| 19 | one float, one byte |
| 26, 28 | position and rotation, half floats |
| 27 | position, rotation, size, half floats |
| 31 | position, half floats |
| 32 | rotation, half floats |
| 33 | size, half floats |
| 34 | position and size, half floats |
| 35 | rotation and size, half floats |

Kind 22 is longer and its meaning is not known.

## Open questions and notes

- Files with a version from 2000000 (hex) on, for Metaphor: ReFantazio, and those of Catherine: Full Body differ in several places. GFD Studio has the details.
- What the files that start with `GAP4` look like was not found.

## Sources

- Date: no source
- [GAP](https://amicitia.miraheze.org/wiki/GAP)
- [`ResourceFileHeader.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/IO/ResourceFileHeader.cs)
- [`AnimationPack.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationPack.cs)
- [`Animation.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/Animation.cs)
- [`AnimationController.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationController.cs)
- [`AnimationLayer.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/AnimationLayer.cs)
- [`KeyType.cs`](https://github.com/tge-was-taken/GFD-Studio/blob/21ddc99496e949433828abba105ac41830e29777/GFDLibrary/Animations/KeyType.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist-g.html)
