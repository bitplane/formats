---
id: nanofocus-nms
name: "NanoFocus NMS height map"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["nms"]
mime_types: []
platforms: []
developers: ["NanoFocus"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "specification", "original software"]
---

# NanoFocus NMS height map

Height maps measured by the confocal microscopes of NanoFocus, for example the µsurf series. A grey picture of the surface can follow the heights.

## How to recognise it

There is no signature. SurfaceTopography checks that the two sizes at offset 1368 lie between 1 and 100,000, that the distances after them are above 0, and that the file is long enough for all heights.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMS.py) (Python) | library that reads the heights |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/nms.py) (Python) | library that reads the heights, the date and the grey picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- SurfaceTopography, [`NMS.py`](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMS.py): reader
- surfalize, [`nms.py`](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/nms.py): a second reader

## Samples

- surfalize has two [test files](https://github.com/fredericjs/surfalize/tree/565bf8e45766eacca8cba658b319af135cd3913b/tests/test_files), `test_1.nms` and `test_2.nms`
- SurfaceTopography has two test files too: [nms-1.nms](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/test/file_format_examples/nms-1.nms) and [nms-2.nms](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/test/file_format_examples/nms-2.nms) (789,900 bytes)

## Original software

Not found. The titles of archive.org were searched for the maker's name. The maker's present site, nanofocus.com, offers no program. The web archive's index of nanofocus.de has no saved program either.

## Related formats

None known.

## Technical specification

The head has 3468 bytes. The heights follow, and then the grey picture. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 16 | 8 | lowest height, floating point |
| 24 | 8 | greatest height, floating point |
| 1076 | 16 | date and time as text |
| 1368 | 4 | width: points in a row |
| 1372 | 4 | height: number of rows |
| 1376 | 8 | distance between points in x, floating point |
| 1384 | 8 | distance between points in y, floating point |
| 3468 | 2 × width × height | heights, row by row |
| after them | width × height | grey picture, 1 byte for each point |

A height is stored as a whole number v from 0 to 65535. SurfaceTopography turns it into a real height with

lowest + v ÷ 65534 × (greatest − lowest)

## Open questions and notes

- surfalize adds the greatest height instead of the lowest in this formula. The shape stays the same, but all heights are moved.
- The readers don't agree on the unit of the distance between points. SurfaceTopography takes it as millimetres, surfalize as nanometres.
- 0 may stand for a point that wasn't measured. In surfalize this is written but switched off.
- Only surfalize knows the date and the grey picture. Its two test files are 789,900 bytes long. This fits 512 × 512 points with a grey picture.
- Still to find: meaning of most of the head
- Still to find: program that wrote the files

## Sources

- Date: no source
- [Test files of surfalize](https://github.com/fredericjs/surfalize/tree/565bf8e45766eacca8cba658b319af135cd3913b/tests/test_files): names and sizes only
- [`NMS.py`](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/NMS.py)
- [`nms.py`](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/nms.py)
