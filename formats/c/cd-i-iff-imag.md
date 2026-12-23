---
id: cd-i-iff-imag
name: "CD-I IFF IMAG"
also_known_as: ["IMAG"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Philips CD-i"]
developers: ["OptImage"]
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "CD-I IFF IMAG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cdiIFFImage"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# CD-I IFF IMAG

CD-I IFF IMAG refers to a raster graphics format associated with the [CD-i](https://fileformats.archiveteam.org/wiki/CD-i) CD format. It was designed by a group of CD-i developers, and is not part of the CD-i standard.

It uses the [IFF](https://fileformats.archiveteam.org/wiki/IFF) container format.

## How to recognise it

Files start with ASCII "`FORM`", and have "`IMAGIHDR`" at offset 8.

Names other tools give it: `CD-I IFF Image`, `IFF data, CD-i image`, `deark: cdi_imag`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| deark | reads the kinds DYUV, 4-bit palette and packed 7-bit palette (RL7); the others are refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OS-9/IFF Support Library](http://www.icdia.co.uk/authoring/IFF.docs.pdf) by OptImage, 1992; has the specification
- [deark: `cdiimage.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/cdiimage.c), a reader

## Samples

- [dexvert samples: cdiIFFImage](https://sembiance.com/fileFormatSamples/image/cdiIFFImage/)

## Original software

- Remark: a CD-i source kit named on the wiki has a decoder, but GitHub has blocked that repository

## Related formats

- [ILBM](../i/ilbm.md): the picture format for which the IFF wrapper was made

## Technical specification

From OptImage's document. Numbers are big-endian. The parts come in this order: `IHDR` (header), `IPAR` (optional details), `PLTE` (palette), `YUVS` (optional start values) and `IDAT` (the picture). The header has the width, the bytes per line, the height, the way of coding and the bits per pixel, 2 bytes each. The palette part has the first number, the count, then the colours with 3 bytes each.

| Code | Pixels |
|---|---|
| 1 | red, green, blue; 24 bits |
| 2 | 15 bits; the upper and lower halves are stored apart |
| 3 | DYUV: differences from the pixel before |
| 4 to 7 | palette with 8, 7, 4 or 3 bits |
| 8, 9 | palette with 7 or 3 bits, packed as runs |
| 10 | only a palette |

For code 3 the header also gives the start value of the lines, or says that each line has its own.

## Open questions and notes

- The author of CD-i Emulator wrote in May 2025 about plans to publish source code that reads all picture kinds of the CD-i. Whether it came out was not checked.
- A source kit named on the wiki was blocked by GitHub.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CD-I_IFF_IMAG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CD-I_IFF_IMAG), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 156
- <http://www.icdia.co.uk/authoring/IFF.docs.pdf>
- <https://cdibits.blogspot.com/2025/05/preparing-for-cd-i-audiovideo-decoder.html>
- [OS-9/IFF Support Library](http://www.icdia.co.uk/authoring/IFF.docs.pdf)
- [deark: `cdiimage.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/cdiimage.c)
