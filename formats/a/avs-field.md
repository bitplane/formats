---
id: avs-field
name: "AVS field"
also_known_as: ["AVS FLD"]
kinds: ["scientific or geospatial"]
extensions: ["fld"]
mime_types: []
platforms: []
developers: ["Advanced Visual Systems"]
first_released: "unknown"
date_basis: "the description gives no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "original software"]
---

# AVS field

Grid data of the visualization system AVS: values on a grid with any number of dimensions, one or more for each point. A text header describes the grid. The values follow in the same file or stand in others.

## How to recognise it

- The first five characters are `# AVS`.

## Versions and variants

- **Native**: header, two form feed characters, then binary data.
- **With other files**: the header names the files that hold the values and the coordinates.

## What opens it

| Program | What it does |
|---|---|
| [KVS](https://github.com/CCSEPBVR/KVS) | Visualization library, reads the native form |
| [PyMOL](https://github.com/schrodinger/pymol-open-source) | Its copy of VMD's plug-in reads the simple kind that the program AutoDock writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AVS field format](https://paulbourke.net/dataformats/field/), Paul Bourke's copy of the description
- [AVSField.cpp](https://github.com/CCSEPBVR/KVS/blob/92cfd556517ed8bf96c853d91da58d20bcd17bb7/KVS2.9mod4meta/Source/Core/FileFormat/AVSField/AVSField.cpp), KVS's reader
- [avsplugin.cpp](https://github.com/schrodinger/pymol-open-source/blob/5c448d743291f79599b9570cd7dbd7d1f9c12bec/contrib/uiuc/plugins/molfile_plugin/src/avsplugin.cpp), VMD's reader for AutoDock's files

## Samples

None recorded yet.

## Original software

- AVS (Application Visualization System)

## Related formats

- [AVS UCD (unstructured cell data)](../a/avs-ucd.md): the same system's format for irregular meshes
- [AVS X image](../a/avs-x-image.md): its picture format

## Technical specification

The header is text with `name=value` lines. `#` starts a comment.

| Name | Value |
| --- | --- |
| `ndim` | Number of dimensions of the grid |
| `dim1`, `dim2` ... | Size of each |
| `nspace` | Number of coordinates for each point |
| `veclen` | Number of values for each point |
| `data` | `byte`, `short`, `integer`, `float` or `double` |
| `field` | `uniform`, `rectilinear` or `irregular` |
| `label`, `min_ext`, `max_ext` | Names of the values, corners of the grid; optional, known from KVS |

In the native form two form feeds (0x0C) end the header. All values of the first point follow, then those of the next; the first dimension changes fastest. After them come the coordinates as floats, first all x, then all y and so on. A uniform grid needs few or none, an irregular one has a set for each point.

In the other form the header has lines such as these instead:

`variable 1 file=name filetype=ascii skip=2 offset=0 stride=3`

`coord 1 file=name filetype=binary skip=0 offset=0 stride=1`

`filetype` is `ascii`, `binary` or `unformatted` (Fortran). `offset` is the number of values to pass over before the first one, `stride` the distance from one value to the next. `skip`, which the description doesn't mention, is the number of lines to pass over at the start; it is in the files of AutoDock. VMD's reader takes 0, 0 and 1 if they are left out.

## Open questions and notes

- KVS takes native data as little-endian and adds comment lines of its own, `# bits =` and `# signed =`. The description leaves the byte order to the machine.
- `byte` is unsigned in KVS.

## Sources

- [AVS field format](https://paulbourke.net/dataformats/field/)
- [AVSField.cpp](https://github.com/CCSEPBVR/KVS/blob/92cfd556517ed8bf96c853d91da58d20bcd17bb7/KVS2.9mod4meta/Source/Core/FileFormat/AVSField/AVSField.cpp)
- [avsplugin.cpp](https://github.com/schrodinger/pymol-open-source/blob/5c448d743291f79599b9570cd7dbd7d1f9c12bec/contrib/uiuc/plugins/molfile_plugin/src/avsplugin.cpp)
