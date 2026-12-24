---
id: lightscape-preparation-files
name: "Lightscape preparation and block files"
also_known_as: ["Lightscape LP", "Lightscape block"]
kinds: ["3D model or scene"]
extensions: ["lp", "blk", "atr", "lay", "df", "vw", "ls"]
mime_types: []
platforms: ["Windows"]
developers: ["Lightscape", "Autodesk"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# Lightscape preparation and block files

The files in which Lightscape kept a building or room before and after it calculated the light. Lightscape was a program for realistic lighting; Autodesk's 3ds Max could write and partly read its files.

## How to recognise it

Not known. No description of the contents was found, only the endings.

## Versions and variants

| Size | Meaning |
|---|---|
| Ending | Contents |
| `.lp` | preparation file: the whole model before the calculation; the main format |
| `.ls` | solution file: the result |
| `.blk` | block file: materials, lights and geometry that can be loaded in parts |
| `.atr` | materials |
| `.lay` | layers |
| `.df` | settings for the calculation |
| `.vw` | a view |

## What opens it

| Program | What it does |
|---|---|
| Lightscape | the original program |
| Autodesk 3ds Max (2012 and older) | writes `.lp`, `.vw`, `.blk`, `.atr`, `.lay` and `.df`; reads `.lp`, `.vw` and `.ls` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Autodesk: [Lightscape files, in the help of 3ds Max 2012](https://download.autodesk.com/us/3dsmax/2012help/files/GUID-4F1AA0DC-4D76-498F-802B-A1F4EB7AFFF-2836.htm)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Lightscape LSB](../l/lightscape-lsb.md): the binary object file read by OpenSceneGraph
- [Lightscape animation (LA)](../l/lightscape-animation.md): the camera path

## Technical specification

Not known.

## Open questions and notes

- The help page says in 2012 that support for Lightscape is being retired.
- A code search on GitHub found no reader for these files.

## Sources

- [Lightscape files, in the help of 3ds Max 2012](https://download.autodesk.com/us/3dsmax/2012help/files/GUID-4F1AA0DC-4D76-498F-802B-A1F4EB7AFFF-2836.htm)
