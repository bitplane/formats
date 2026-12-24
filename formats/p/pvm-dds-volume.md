---
id: pvm-dds-volume
name: "PVM volume of the V^3 renderer"
also_known_as: ["DDS v3d", "Differential Data Stream", "Roettger PVM"]
kinds: ["scientific or geospatial"]
extensions: ["pvm"]
mime_types: []
platforms: []
developers: ["Stefan Roettger"]
first_released: "unknown"
date_basis: "the code gives no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PVM volume of the V^3 renderer

Volume format of Stefan Roettger's volume renderer V^3. A PVM file is a short text header with raw voxels, but nearly always the whole of it is compressed. It isn't related to the [PVM of Sega's games](../s/sega-pvm-gvm.md).

## How to recognise it

- Compressed files start with `DDS v3d` or `DDS v3e` and a line end.
- Plain files start with `PVM`, `PVM2` or `PVM3` and a line end.

## Versions and variants

- `PVM`: cubic voxels.
- `PVM2`: adds the relative size of a voxel.
- `PVM3`: adds four texts.

## What opens it

| Program | What it does |
|---|---|
| [Inviwo](https://github.com/inviwo/inviwo) | Visualization program, reads it with Roettger's own code |
| [BorgVR](https://github.com/JensDerKrueger/BorgVR) | Volume viewer with a reader of its own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ddsbase.cpp](https://github.com/inviwo/inviwo/blob/57f841490686bc581134702c17495dad4a4f9815/modules/pvm/ext/tidds/tidds/src/ddsbase.cpp), Roettger's code for reading and writing, in Inviwo
- [PVMParser.swift](https://github.com/JensDerKrueger/BorgVR/blob/6ba3292b7cdf8f1c61c0119eaafd7b966c82dc7c/BORGVR-IO/Importers/PVM/PVMParser.swift), BorgVR's reader
- [PVM file format](https://paulbourke.net/dataformats/pvm/), Paul Bourke's description

## Samples

None recorded yet.

## Original software

- [V^3](http://stereofx.org/volume.html), Stefan Roettger's volume renderer; address from the code, not opened

## Related formats

- [PVM and GVM texture archives](../s/sega-pvm-gvm.md): another format with the ending `.pvm`
- [DirectDraw Surface](../d/directdraw-surface.md): another format that starts with `DDS `

## Technical specification

**Plain file.** Text lines, then voxels:

| Line | Content |
| --- | --- |
| 1 | `PVM`, `PVM2` or `PVM3` |
| 2 | Width, height, depth |
| 3 | Only PVM2 and PVM3: size of a voxel in x, y, z |
| next | Components: bytes for each voxel |

One component is a grey byte. Two are one 16-bit number, high byte first. BorgVR takes three and four as colours. x changes fastest. In PVM3, four texts ended by a zero byte follow after the voxels: description, courtesy, parameter and comment.

**Compressed file.** After the 8-byte mark comes a stream of bits, highest bit first, with 32-bit words stored high byte first. It holds the whole plain file, header included.

1. 2 bits: `skip` - 1. This is the number of components.
2. 16 bits: `strip` - 1. This is the width.
3. Then runs, until one has the count 0. A run has 7 bits for the count and 3 bits for a code. Code 0 means differences of 0 bits, any other code c means c + 1 bits.
4. For each of the run's bytes: a difference of that many bits, stored with half of its range added.

A byte is the difference plus the byte before it. After the first `strip` + 1 bytes the slope of the row above is added too: `b[i] = b[i-1] + b[i-strip] - b[i-strip-1] + d`. Only the lowest 8 bits count.

At the end the bytes have to be put back in order: the stream has every `skip`-th byte of the file, beginning with the first, then every `skip`-th beginning with the second, and so on. The text header at the start of the file counts too. In `DDS v3d` this covers the whole file. In `DDS v3e`, used for files over 16 MB, it is done in blocks of `skip` x 2^24 bytes.

## Open questions and notes

- Paul Bourke's page puts the four texts of PVM3 before the voxels and adds a zero byte after the header. Roettger's code and BorgVR have the texts after the voxels and no such byte.

## Sources

- [ddsbase.cpp](https://github.com/inviwo/inviwo/blob/57f841490686bc581134702c17495dad4a4f9815/modules/pvm/ext/tidds/tidds/src/ddsbase.cpp)
- [PVMParser.swift](https://github.com/JensDerKrueger/BorgVR/blob/6ba3292b7cdf8f1c61c0119eaafd7b966c82dc7c/BORGVR-IO/Importers/PVM/PVMParser.swift)
- [PVM file format](https://paulbourke.net/dataformats/pvm/)
