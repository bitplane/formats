---
id: r-and-r-font-information
name: "R&R font information file"
also_known_as: ["FIF"]
kinds: ["document, catalogue or container"]
extensions: ["fif"]
mime_types: []
platforms: ["DOS"]
developers: ["Concentric Data Systems"]
first_released: "<=1992"
date_basis: "sourced limit: version 5.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# R&R font information file

Data on the fonts of a printer for R&R Report Writer, a program for DOS that prints reports from databases. It is listed because of its link with fonts. The file most likely holds measures and names, not the shapes of the letters.

## How to recognise it

Starts with the bytes `00 00 00 01 03` and has the text `F000` at offset 42. The ending `.fif` is also used by [Fractal Image Format](../f/fractal-image-format.md), which is something else.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| R&R Report Writer (DOS) | the program itself |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fif-rr.trid.xml), made from 9 files

## Samples

None recorded yet.

## Original software

- [R&R Report Writer 5.0](https://archive.org/details/r-r-report-writer-v-5.0) (1992) for DOS, images of the disks. They were not unpacked for this page

## Related formats

None known.

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `00 00 00 01 03` | the same in all files |
| 42 | `F000` | probably the name of the first font |

The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Compare a file with the list of fonts of the printer it is for

## Sources

- The date: [R&R Report Writer 5.0](https://archive.org/details/r-r-report-writer-v-5.0)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fif-rr.trid.xml)
