---
id: molecular-imaging-stp
name: "Molecular Imaging STP"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["stp"]
mime_types: []
platforms: []
developers: ["Molecular Imaging"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Molecular Imaging STP

Pictures from scanning probe microscopes by Molecular Imaging. One file can hold several pictures of the same place, such as height and current.

## How to recognise it

The file starts with `UK SOFT`, CR and LF. The extension is `.stp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [stpfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/stpfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web archive's list of molec.com were searched.

## Related formats

- [WSxM data](../n/nanotec-wsxm.md): another format with the extension `.stp`

## Technical specification

From Gwyddion's source. No second reader was found.

**Header**: text lines ended by CR and LF. The first 14 characters of a line are the name, filled up with spaces, and the rest is the value. Lines before the first `buffer_id` hold for the whole file. Each `buffer_id` starts the settings of one picture. The line `Data_section`, also filled up to 14 characters, ends the header.

| Name | Contents |
|---|---|
| `samples_x`, `samples_y` | width and height in pixels |
| `length_x`, `length_y` | width and height of the area in ångström |
| `z_v_to_angs` | movement in z in ångström per volt, for the whole file |
| `servo_range` | range in volts |
| `source_mode` | what the picture shows |
| `Date`, `time` | when it was made |

**Pixels**: unsigned 16-bit numbers, little-endian. The pictures follow one another without gaps. The bottom row comes first.

| `source_mode` | Value |
|---|---|
| 1, 9, 10, 24 | height: pixel × `z_v_to_angs` × `servo_range` / 32768, in ångström |
| 99 | an outside signal: pixel × `ExSourceZFact`, in the unit `ExSourceZUnit`. If `ExSourceZBip` is `TRUE`, 32768 is taken off first |
| others | current, bending, friction and so on: (pixel - 32768) × 10 / 32768, in volts |

## Open questions and notes

None recorded yet.

## Sources

- [stpfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/stpfile.c)
