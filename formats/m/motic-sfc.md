---
id: motic-sfc
name: "Motic Images Plus capture (SFC)"
also_known_as: ["SFC", "Motic Images Plus Single File Capture"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["sfc"]
mime_types: []
platforms: ["Windows"]
developers: ["Motic"]
first_released: "<=2011"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "specification", "documentation", "original software"]
---

# Motic Images Plus capture (SFC)

Pictures from Motic's microscope cameras, as the maker's program saves them. The pixels aren't packed.

## How to recognise it

No signature is known.

## Versions and variants

None recorded.

## What opens it

A blog article has a few lines of Matlab code that show such a file. No finished program that reads these files was found.

## Documentation

- [Johann Glaser: Motic Microscope Camera SFC File Format](https://johann-glaser.blogspot.com/2011/04/motic-microscope-camera-sfc-file-format.html): places of the size and of the pixels, from April 2011.
- One search of public code found no reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 11 | 4 | width |
| 15 | 4 | height |
| 273 | width × height × 3 | pixels: red, green, blue; from the left, top row first |

The article gives no byte order. Its code uses the one of the computer, so on a PC the low byte comes first. The meaning of the other bytes before 273 isn't known.

## Open questions and notes

- The author tried this only with files that came straight from the camera. Files that were changed in the program afterwards may be different.

## Sources

- [Johann Glaser: Motic Microscope Camera SFC File Format](https://johann-glaser.blogspot.com/2011/04/motic-microscope-camera-sfc-file-format.html)
