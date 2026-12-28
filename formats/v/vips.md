---
id: vips
name: "VIPS"
also_known_as: ["libvips image"]
kinds: ["raster"]
extensions: ["v"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced limit: the change log of libvips names .v files in August 1999; our estimate without a source: about 1993"
registry_ids:
  just_solve: "VIPS"
  pronom: ["fmt/1811"]
  wikidata: []
  loc: []
  dexvert: ["vips"]
opened_by: "library"
status: researched
needs: ["date"]
---

# VIPS

The own format of libvips, a library for very large pictures. The library grew out of European research projects on imaging paintings; the first of them, VASARI, ended in 1993.

## How to recognise it

Files start with `B6 A6 F2 08` if numbers have the low byte first, as on a PC, or with `08 F2 A6 B6` if they have the high byte first.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libvips | the format's own library; reads and writes |
| ImageMagick | reads and writes; libvips calls its support "basic" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libvips: The libvips file format](https://www.libvips.org/API/current/file-format.html)

### More links

- [VIPS](https://en.wikipedia.org/wiki/VIPS_%28software%29)
- [History of VIPS](https://github.com/libvips/libvips/wiki/VIPS-History): the work on the library began in July 1989, and the first paper on it is of 1996

## Samples

- [dexvert samples: vips](https://sembiance.com/fileFormatSamples/image/vips/)

## Original software

- [libvips](https://github.com/libvips/libvips): the library, with the tools `vips`, `vipsheader` and `vipsedit`

## Related formats

- [Radiance HDR](../r/radiance-hdr.md): one of the two ways to pack pixels comes from there

## Technical specification

From the description by libvips.

- **Byte order:** `B6 A6 F2 08` means the low byte first, `08 F2 A6 B6` the high byte first, for the header and the pixels alike. This is how [the program](https://github.com/libvips/libvips/blob/f9e434e05e10520c27eb8f65263aac6cb7547675/libvips/iofuncs/vips.c) writes and reads its files, with the two values from [`image.h`](https://github.com/libvips/libvips/blob/f9e434e05e10520c27eb8f65263aac6cb7547675/libvips/include/vips/image.h). Its description says the opposite, and that the header always has the low byte first.
- The header has 64 bytes, with 4 bytes for each field: width at 4, height at 8, number of bands at 12, kind of number at 20, packing at 24, colour model at 28, resolution at 32 and 36 (pixels per millimetre, floating-point), position at 48 and 52.
- Kinds of number: 0 and 1 for 1 byte, 2 and 3 for 2, 4 and 5 for 4 (without and with sign), 6 floating-point with 4 bytes, 7 two of these, 8 floating-point with 8 bytes, 9 two of these.
- Packing: 0 none, 2 L\*a\*b\* in 4 bytes, 6 as in Radiance HDR.
- The pixels follow, line by line from the top, with the bands mixed and no padding.
- A pixel can also be packed in 4 bytes, either as L\*a\*b\* colour (10, 11 and 11 bits: the highest 8 of each in three bytes, the rest as 2, 3 and 3 bits in the fourth) or as in [Radiance HDR](../r/radiance-hdr.md).
- After the pixels can come a block of XML with other data, such as a colour profile or EXIF.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [change log of libvips](https://github.com/libvips/libvips/blob/f9e434e05e10520c27eb8f65263aac6cb7547675/ChangeLog), line 4378, in the notes for August 1999
- [History of VIPS](https://github.com/libvips/libvips/wiki/VIPS-History)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIPS), CC0
- [dexvert: `src/format/image/vips.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vips.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 454
- [libvips: The libvips file format](https://www.libvips.org/API/current/file-format.html)
- [Wikipedia: VIPS](https://en.wikipedia.org/wiki/VIPS_%28software%29)
