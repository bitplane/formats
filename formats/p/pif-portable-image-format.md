---
id: pif-portable-image-format
name: "PIF (Portable Image Format)"
also_known_as: []
kinds: ["raster"]
extensions: ["pif"]
mime_types: []
platforms: []
developers: []
first_released: "~2022"
date_basis: "sourced"
registry_ids:
  just_solve: "PIF (Portable Image Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PIF (Portable Image Format)

PIF (Portable Image Format, or maybe it's Portable Image File) is a raster graphics format, designed for use with embedded systems. It was developed by a person known as gfcwfzkm.

## How to recognise it

Files start with signature bytes `'P' 'I' 'F' 0x00`.

## Versions and variants

| Colour mode | Bits per pixel |
|---|---|
| RGB888 | 24 |
| RGB565 | 16 |
| RGB332 | 8 |
| RGB16C, 16 fixed colours | 4 |
| black and white | 1 |
| indexed, with a palette in RGB332, RGB565 or RGB888 | varies |

Each can be plain or run-length coded. From the [project page](https://github.com/gfcwfzkm/PIF-Image-Format).

## What opens it

| Program | What it does |
|---|---|
| gfcwfzkm/PIF-Image-Format | the author's own C and Python libraries, converter and viewer; reads and writes |
| pascal-pif-library | opens and draws; Lazarus and Delphi |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GitHub project](https://github.com/gfcwfzkm/PIF-Image-Format)
- [Portable Image File (PIF) library for Lazarus and Delphi](http://jayakody2000lk.blogspot.com/2022/05/portable-image-file-pif-library-for.html) ([GitHub](https://github.com/dilshan/pascal-pif-library))

## Documentation

- [PIF Format Specification](https://github.com/gfcwfzkm/PIF-Image-Format/tree/main/Specification), as a PDF and a spreadsheet
- The project also says it has definitions for ImHex and Kaitai Struct

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A file header, an image header, an optional colour table and the pixels, plain or run-length coded. The published specification gives the fields; its PDF could not be read as text here.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PIF_(Portable_Image_Format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIF_(Portable_Image_Format)), CC0
- <https://github.com/gfcwfzkm/PIF-Image-Format>
- <https://github.com/dilshan/pascal-pif-library>
