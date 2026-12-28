---
id: effekseer-model
name: "Effekseer model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["efkmodel"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Effekseer"]
first_released: "<=2021"
date_basis: "sourced limit: the converter that writes this format is in the project's repository since March 2021"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Effekseer model

Meshes for Effekseer, a free program for making visual effects in games. Particles can be small models, which the program converts from other formats into this simple one. A model can have several frames, one mesh for each.

## How to recognise it

There is no mark. The first number is the version, 0 to 6.

## Versions and variants

| Version | What came |
|---|---|
| 1 | a colour for each corner point |
| 2, 5 and later | a scale after the version number |
| 5 | several frames |
| 6 | a second place in the texture |

## What opens it

| Program | What it does |
|---|---|
| Effekseer | makes and shows them |
| sc-file | converts them to other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The program's loader: [Effekseer.Model.cpp](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Dev/Cpp/Effekseer/Effekseer/Model/Effekseer.Model.cpp) and [Effekseer.Model.h](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Dev/Cpp/Effekseer/Effekseer/Model/Effekseer.Model.h)
- An independent reader: [efkmodel/decoder.py](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/efkmodel/decoder.py)

## Samples

- [Cube.efkmodel](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Examples/Resources/Model/Cube.efkmodel), [block.efkmodel](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Dev/Cpp/Test/Resource/Model/block.efkmodel), [LongSword_Blade.efkmodel](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Release/Sample/01_Pierre02/Model/LongSword_Blade.efkmodel) and [ball2.efkmodel](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Release/Sample/01_Suzuki01/001_magma_effect/mqo/ball2.efkmodel) in the repository of the program

## Original software

- [Releases of the maker](https://github.com/effekseer/Effekseer/releases), all versions since 2015, among them 1.80.8, for Windows, macOS and Linux
- [Effekseer 1.7.3.0](https://archive.org/details/effekseer-1.7.3.0-win), for Windows

## Related formats

- The program comes with a converter from [Metasequoia document (MQO)](../m/metasequoia-mqo.md).

## Technical specification

Numbers have the low byte first and take 4 bytes unless noted.

| Size | Meaning |
|---|---|
| 4 | version |
| 4 | in version 2 and from version 5: scale, floating point |
| 4 | number of models, kept for old files |
| 4 | from version 5: number of frames |

For each frame the number of points, the points, the number of triangles and the triangles.

**A point**

| Size | Meaning |
|---|---|
| 12 | position |
| 12 | normal |
| 12 | binormal |
| 12 | tangent |
| 8 | place in the texture |
| 8 | from version 6: second place in the texture |
| 4 | from version 1: colour, red, green, blue, opacity |

**A triangle** has three numbers of 4 bytes that count from 0.

## Open questions and notes

- The program skips the scale when it loads a model.

## Sources

- [Effekseer.Model.cpp](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Dev/Cpp/Effekseer/Effekseer/Model/Effekseer.Model.cpp)
- [Effekseer.Model.h](https://github.com/effekseer/Effekseer/blob/b5700082b49bc5f919610880dafddc90211a9a4e/Dev/Cpp/Effekseer/Effekseer/Model/Effekseer.Model.h)
- [efkmodel/decoder.py](https://github.com/onejeuu/sc-file/blob/e7695acfd60e5fcbb9bfc6b576b047be30b7f036/scfile/formats/efkmodel/decoder.py)
