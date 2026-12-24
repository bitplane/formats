---
id: oil-openil
name: "OIL (OpenIL)"
also_known_as: ["Open Image Library"]
kinds: ["raster"]
extensions: ["oil"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "OIL (OpenIL)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# OIL (OpenIL)

Pictures and short animations from OpenIL, an open source image library that was later renamed DevIL. Only versions from about a year supported the format.

## How to recognise it

Begins with `4F 49 4C 00 71 3D 69 00` (the text `OIL`, a zero byte and a fixed number). The extension is `.oil`.

## Versions and variants

There is one version of the format, 1. The library's support changed:

| Version | Date | What changed | Source |
|---|---|---|---|
| OpenIL 2.1.0b | 29 December 2000 | First with the format | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OIL_%28OpenIL%29) |
| DevIL 1.1.8 | 2001 | Last with the format | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OIL_%28OpenIL%29) |
| DevIL 1.1.9 | 2 November 2001 | The format was taken out | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OIL_%28OpenIL%29) |

## What opens it

| Program | What it does |
|---|---|
| [DevIL 1.1.8](https://sourceforge.net/projects/openil/files/DevIL/1.1.8/) (C, 2001) | the owner's own library; reads and writes |
| PNGCrushCS | reads the first picture, but not files packed with LZO |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DevIL documentation 1.1.8](https://sourceforge.net/projects/openil/files/DevIL%20Docs%20and%20Tutorials/1.1.8/): the specification is inside the package, at `ImageLib/docs/oil_spec/index.htm`
- [DevIL at SourceForge](https://sourceforge.net/projects/openil/)
- [DevIL's website in 2001](https://web.archive.org/web/20010925214354/http://www.imagelib.org/) (archived copy)
- [Wikipedia: DevIL](https://en.wikipedia.org/wiki/DevIL)

## Samples

- There are a few test files in the source distribution (ImageLib/testil/windowstest/resources/*.oil).

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md): the way of packing runs comes from there

## Technical specification

From PNGCrushCS, whose source says that it follows the specification of DevIL 1.1.8. Numbers are little-endian.

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 4 | `OIL`, 0 |
| 4 | 4 | `71 3D 69 00` |
| 8 | 2 | version, 1 |
| 10 | 4 | number of pictures |
| 14 | 4 | place of the list |
| 18 | 4 | not used by PNGCrushCS |
| 22 | 83 | "This is a graphics file based on the Open Image Library file format specification." and a zero |

The list has 263 bytes for each picture: its name (255), its place (4) and its length (4). Several pictures make an animation.

A picture starts with 25 bytes: width, height and depth (4 bytes each), number of channels, bytes per channel, kind (1 palette, 2 grey, 3 BGR, 4 BGRA) and packing (1 byte each), 5 bytes that PNGCrushCS doesn't use, and the length of the pixels (4). With kind 1 a palette follows: its length in bytes (4), then 4 bytes per colour: blue, green, red and one more. Then come the pixels.

The packing is 0 none, 1 runs, 2 LZO or 3 zlib. In runs, as in [TGA](../t/tga.md), the lower 7 bits of a control byte plus 1 are a number of pixels. If the top bit is set, one pixel follows and is repeated that many times. If not, that many pixels follow.

## Open questions and notes

- PNGCrushCS's source says that the specification does not state whether rows go from top to bottom. It reads them from the bottom.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OIL_(OpenIL)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OIL_(OpenIL)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Oil`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Oil)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 306
