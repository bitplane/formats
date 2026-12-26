---
id: plan-9-image
name: "Plan 9 Image"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Plan 9"]
developers: ["Bell Labs"]
first_released: "?1989"
date_basis: "sourced; 1980s, uncertain"
registry_ids:
  just_solve: "Plan 9 Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Plan 9 Image

The Plan 9 image format is used in the Plan 9 from Bell Labs operating system. It does appear to have been used in Bell Labs before Plan 9's creation, but no name was given to it.

A Plan 9 image file can be either compressed or uncompressed. The uncompressed format starts with 5 groups of 12 bytes indicating image information in plaintext. The compressed format starts with the string `compressed\n`, then 7 groups of 12 bytes indicating image information in plaintext. The remainder of the image format is the pixel data itself, formatted as determined by the previous info, either uncompressed, or compressed using LZ77, respectively.

## How to recognise it

No fixed signature. Compressed files begin with the word `compressed` and a line end. Other files begin with five text fields of 12 characters.

## Versions and variants

| Kind | What differs |
|---|---|
| new header | the first field names the colour channels, such as `r8g8b8` |
| old header | the first field is a number, 0 to 3, for 1, 2, 4 or 8 bits per pixel; no longer recommended |

Either can be compressed. From the [manual page](http://p9f.org/magic/man2html/6/image).

## What opens it

| Program | What it does |
|---|---|
| plan9port topng and page | part of the Unix port of the Plan 9 tools; `topng` converts to PNG, `page` shows pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://p9f.org/magic/man2html/6/image>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

After the channel field come the corners of the picture's rectangle as decimal text, then the rows. The first pixel is in the high bits of a byte. In a pixel of several bytes the last named channel comes first, so `r8g8b8` is stored blue, green, red. Compressed data is cut into blocks of whole rows, each with its last row number, its length and up to 6000 bytes of LZ77 codes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Plan_9_Image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Plan_9_Image), CC0
- <https://9fans.github.io/plan9port/man/man1/jpg.html>
