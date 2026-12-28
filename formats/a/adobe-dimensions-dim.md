---
id: adobe-dimensions-dim
name: "Adobe Dimensions document"
also_known_as: ["DIM"]
kinds: ["3D model or scene"]
extensions: ["dim"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Adobe"]
first_released: "<=1992"
date_basis: "sourced limit: the program came out in 1992, [Just Solve](http://fileformats.archiveteam.org/wiki/Adobe_Dimensions)"
registry_ids:
  just_solve: "Adobe_Dimensions"
  pronom: []
  wikidata: ["Q66458674"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Adobe Dimensions document

Adobe Dimensions was a small 3D program sold beside Illustrator. It gave depth to flat artwork and rendered it. Its documents are text with points in x, y and z and with the settings of camera and light. It has nothing to do with the later [Adobe Dimension](../a/adobe-dimension-dn.md), without the "s".

## How to recognise it

The three known kinds of file, after [Just Solve](http://fileformats.archiveteam.org/wiki/Adobe_Dimensions):

| Program version | First text | Number after "version" | Last text | Macintosh type and creator |
|---|---|---|---|---|
| 1 | `version` | usually 9 | `gobject end` | `AD3D`, `AD3D` |
| 2 | `version` | usually 17 | `gobject end` | `AD3E`, `AD3D` |
| 3 | `%!Adobe-Dimensions`, then `version` | usually 19 | `ggroup end` | `AD3F`, `AD3D` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Dimensions | the program itself; the last version was 3.0.1 |

No other program that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve: Adobe Dimensions](http://fileformats.archiveteam.org/wiki/Adobe_Dimensions): how to tell the versions apart
- [Quick reference card](https://archive.org/details/pkmm_Adobe_Dimensions) for the program, a scan

## Samples

From the CD of version 3.0:

- [`GALLERY/CUP.DIM`](https://archive.org/download/adobe-dimensions-3-0/Adobe-Dimensions-3-0.ISO/GALLERY%2FCUP.DIM) (80,390 bytes)
- [`GALLERY/DOG.DIM`](https://archive.org/download/adobe-dimensions-3-0/Adobe-Dimensions-3-0.ISO/GALLERY%2FDOG.DIM) (206,885 bytes)
- [`GALLERY/GLOBE.DIM`](https://archive.org/download/adobe-dimensions-3-0/Adobe-Dimensions-3-0.ISO/GALLERY%2FGLOBE.DIM) (959,205 bytes)

## Original software

- [WinWorld: Adobe Dimensions](https://winworldpc.com/product/adobe-dimensions): 1.0 for the Macintosh (1992) and later versions
- [Adobe Dimensions 3.0](https://archive.org/details/adobe-dimensions-3-0) (1997), a CD
- [Adobe Dimensions 3.0.1](https://archive.org/details/adobe-dimensions-301) for the Macintosh

## Related formats

- [Adobe Dimension document](../a/adobe-dimension-dn.md): a later program with nearly the same name

## Technical specification

Only the outer frame is described: text lines that begin with `version` and a number and end with `gobject end` or `ggroup end`. In between are points, camera and light. How these lines are built is not known to us.

## Open questions and notes

- A web search found no description of the lines inside the file.
- Adobe ended the program in 2004. Some of its features moved into Illustrator CS as effects ([Wikipedia](https://en.wikipedia.org/wiki/Adobe_Dimension)).

## Sources

- [Wikipedia: Adobe Dimension](https://en.wikipedia.org/wiki/Adobe_Dimension), with a paragraph on the older program
- [Just Solve: Adobe Dimensions](http://fileformats.archiveteam.org/wiki/Adobe_Dimensions)
