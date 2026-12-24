---
id: nanotec-wsxm
name: "WSxM data"
also_known_as: ["Nanotec WSxM", "WSxM curves"]
kinds: ["scientific or geospatial"]
extensions: [".stp", ".top", ".tom", ".cur"]
mime_types: ["application/x-wsxm-spm", "application/x-wsxm-curve"]
platforms: []
developers: ["Nanotec Electronica", "WSxM solutions"]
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
needs: ["date", "samples", "documentation"]
---

# WSxM data

Files of WSxM, a program for measuring and working with height pictures from scanning probe microscopes. A text header stands before the raw values.

## How to recognise it

The first line starts with `WSxM file copyright` and goes on with `Nanotec Electronica`, `WSxM solutions` or `UAM`. The second line is `SxM Image file` for a picture. For curves it is a name such as `FZ curve file` or `Generic curve file`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads pictures and curves, writes pictures with 64-bit values |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/wsxm) | reads pictures and curves |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/WSXM.py) | reads pictures. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wsxmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wsxmfile.c), Gwyddion's reader and writer, in a copy of its source on GitHub
- [WSxM readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/wsxm)

## Samples

None recorded yet.

## Original software

WSxM

## Related formats

- [Molecular Imaging STP](../m/molecular-imaging-stp.md): another format with the extension `.stp`

## Technical specification

From the readers above.

**Header**: text lines that end with CR and LF. The third line is `Image header size:` and the length of the header. Some programs write a wrong length, so Gwyddion looks for the end mark instead. After that come groups with a name in brackets, such as `[Control]`, and lines `name: value`. The line `[Header end]` is the last.

| Group | Name | Contents |
|---|---|---|
| `General Info` | `Number of columns`, `Number of rows` | width and height in pixels |
| `General Info` | `Image Data Type` | `double`, `float` or `short`. 16 bits if missing |
| `General Info` | `Z Amplitude` | difference of the highest and lowest point, with its unit |
| `Control` | `X Amplitude`, `Y Amplitude` | size of the area, with its unit |
| `Miscellaneous` | `Maximum`, `Minimum` | highest and lowest stored value |

**Pixels** of a picture follow the header: 64-bit or 32-bit floating point, or signed 16-bit whole numbers, all little-endian. The bottom row comes first, and each row runs from right to left. AtomicJ turns the rows around only if the header says that the scan went backward in x.

**Height**: SurfaceTopography takes floating point values as they are. It multiplies 16-bit values by the difference in height divided by the difference of `Maximum` and `Minimum`.

**Curves** have the same kind of header, with `Number of lines` and `Number of points`. Their values are text: for each point, x and y of the first curve, then of the next.

## Open questions and notes

None recorded yet.

## Sources

- [wsxmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/wsxmfile.c)
- [WSxM readers of AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/wsxm)
