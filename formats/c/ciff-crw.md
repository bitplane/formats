---
id: ciff-crw
name: "CIFF / CRW (Canon)"
also_known_as: ["CRW", "CIFF", "Canon RAW 1.0"]
kinds: ["camera raw"]
extensions: ["crw"]
mime_types: ["image/x-canon-crw"]
platforms: []
developers: ["Canon", "CIFF Forum"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/593"]
  wikidata: []
  loc: []
  dexvert: ["crw"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# CIFF / CRW (Canon)

The first format for unprocessed pictures from Canon's digital cameras, such as the D30, the 10D and the PowerShot G1. Canon made it with a group of companies called the CIFF Forum. [CR2](../c/canon-raw-2.md) replaced it from 2004 on.

## How to recognise it

The files start `49 49 1A 00 00 00`, followed by `HEAPCCDR`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CIFF | 12 February 1997 | First release | [Wikipedia](https://en.wikipedia.org/wiki/Camera_Image_File_Format) |
| Image data 1.0, revision 4 | 24 December 1997 | Text of the specification | as above |
| Files and directories 1.0, revision 3 | 9 February 1998 | Text of the specification | as above |
| Canon RAW 1.0 | not found | The files with the extension `.crw` | [fmt/593](https://pronom.nationalarchives.gov.uk/fmt/593) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Camera_Image_File_Format>
- [ExifTool: Canon CRW format](https://exiftool.org/canon_raw.html), a description by Phil Harvey
- [PRONOM: fmt/593](https://pronom.nationalarchives.gov.uk/fmt/593)

## Samples

- [dexvert samples: crw](https://sembiance.com/fileFormatSamples/image/crw/)

## Original software

None recorded yet.

## Related formats

- [Canon Raw 2](../c/canon-raw-2.md) and [CR3](../c/canon-cr3.md): what Canon used later
- [JPEG](../j/jpeg.md): older Canon cameras put a block of this format in their JPEG files, marked `HEAPJPGM`

## Technical specification

From ExifTool's description. The header has the byte order (`II`), its own length (26, in 4 bytes) and the letters `HEAPCCDR`. The rest is a block that can hold other blocks. The list of what a block holds is at its end: the last 4 bytes say where the list starts, counted from the start of the block. The list has the number of entries (2 bytes) and 10 bytes for each: a tag, a length and a place. Small values are put in the entry itself.

The pixels are packed; LibRaw reads them. The number of the pair of code tables (0 to 2) is in the file, and the tables are in the source. Some files have the lowest 2 bits of all pixels first, from offset 26, four pixels in a byte with the first in the lowest bits. The packed data begin 540 bytes into the file, plus the size of those low bits. A zero byte after `FF` is skipped.

The pixels come in blocks of 64, straight on over the ends of rows. The first value of a block uses the first table, the others the second. A code gives a byte: the high 4 bits are how many zeros to skip, the low 4 bits the length of the number that follows, as in JPEG. Code `00` ends a block, except for the first value, and `FF` is one zero. The first number of a block is added to the first number of the block before. Every number is then added to the last pixel but one, so odd and even columns are separate; both start with 512 in every row.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: [Wikipedia: Camera Image File Format](https://en.wikipedia.org/wiki/Camera_Image_File_Format) (released 12 February 1997)
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/crw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/crw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 87
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
