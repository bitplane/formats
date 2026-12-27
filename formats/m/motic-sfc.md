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
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "documentation"]
---

# Motic Images Plus capture (SFC)

Pictures from Motic's microscope cameras, as the maker's program saves them. The pixels aren't packed.

## How to recognise it

The file begins with the five letters `JUN-G`. Two zero bytes and the word `Copyright` follow at offset 17, and `-20` stands at offset 33. TrID found this in 44 files.

## Versions and variants

None recorded.

## What opens it

The maker's program Motic Images opens its own files again. The maker says that measurements and sound in such a file can still be changed after it was saved.

A blog article has a few lines of Matlab code that show such a file. No other finished program that reads these files was found.

## Documentation

- [Johann Glaser: Motic Microscope Camera SFC File Format](https://johann-glaser.blogspot.com/2011/04/motic-microscope-camera-sfc-file-format.html): places of the size and of the pixels, from April 2011.
- One search of public code found no reader.
- [Motic Images Plus Version 2.0 ML](https://archive.org/details/manualzilla-id-6463499), a short manual in French. Its pictures show folders full of `.sfc` files
- [Motic's article on its programs](https://moticmicroscopes.com/blogs/news/enhance-your-digital-microscopy-platform-with-motics-professional-image-analysis-tools)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sfc-motic.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [Motic Images Plus 2.0](https://archive.org/details/motic-images-plus-2.0) for Windows, a disc of about 2010
- [Motic Educator](https://archive.org/details/motic-educator) (2004), a teaching disc of Motic China Group with drivers for its cameras. Its list of files has no `.sfc`

None of them was opened for this page.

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
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sfc-motic.trid.xml)
- [Motic's article on its programs](https://moticmicroscopes.com/blogs/news/enhance-your-digital-microscopy-platform-with-motics-professional-image-analysis-tools)
- [Motic Images Plus Version 2.0 ML](https://archive.org/details/manualzilla-id-6463499)
