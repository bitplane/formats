---
id: alpha-microsystems-bmp
name: "Alpha Microsystems BMP"
also_known_as: []
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["AMOS (Alpha Microsystems)"]
developers: ["Alpha Microsystems"]
first_released: "1990"
date_basis: "estimate, with a sourced limit of <=1990"
registry_ids:
  just_solve: "Alpha Microsystems BMP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["alphaMicrosystemsBMP"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Alpha Microsystems BMP

Alpha Microsystems BMP is a raster image format. Images may be uncompressed, or use [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression.

Alpha Microsystems BMP is not related to [Windows BMP](../b/bmp.md).

## How to recognise it

There is no fixed signature. The file starts with a 10-byte header that other files on Alpha Microsystems computers also have. `FF FF 00 01 64 00 00 00 03 00` has been seen.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental; HLS palettes and files without a palette refused |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- [deark](https://entropymine.com/deark/)

## Documentation

- [AMIGOS Graphics Operating System Reference Manual](http://www.alphamicro.com/dsm00/05801a00.pdf), Appendix C
- [AMOS Monitor Calls Manual](http://www.alphamicro.com/dsm00/04010a00.pdf), page A-11: Describes the AMOS file header

### More links

- [Alpha Microsystems](https://en.wikipedia.org/wiki/Alpha_Microsystems)

## Samples

- [dexvert samples: alphaMicrosystemsBMP](https://sembiance.com/fileFormatSamples/image/alphaMicrosystemsBMP/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Appendix C of the AMIGOS manual. Byte order is little-endian, by deark's source.

- 10 bytes: the system's standard file header, with a version number
- 70 bytes: width, height, bits per pixel (1, 4, 8 or 24), flags and packing, 2 bytes each, then a description of 60 bytes
- palette, if bit 0 of the flags is set: the number of colours minus one (2 bytes), then 3 bytes for each colour as red, green, blue. If bit 1 is set, each is 6 bytes as hue, lightness, saturation
- the picture, from the top row down

With packing 1, each row starts with its length in bytes (2 bytes) and is packed in the PackBits way: a count from 0 to 127 means that many plus one bytes to copy; a negative count n means one byte to repeat 1 − n times. The length doesn't count its own 2 bytes. Rows are filled up to a whole byte. With 24 bits a pixel is red, green, blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: [AMIGOS Reference Manual](http://www.alphamicro.com/dsm00/05801a00.pdf) (revision 01, April 1990, describes it)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Alpha_Microsystems_BMP), CC0
- [deark: `modules/alphabmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/alphabmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 37
- [AMIGOS Reference Manual, revision 01](http://www.alphamicro.com/dsm00/05801a00.pdf)
