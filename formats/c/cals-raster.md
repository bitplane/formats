---
id: cals-raster
name: "CALS raster"
also_known_as: ["CALS", "CAL", "MIL-R-28002"]
kinds: ["raster"]
extensions: ["ct1", "cal", "ras", "ct2", "ct3", "nif", "ct4", "c4"]
mime_types: []
platforms: []
developers: ["United States Department of Defense"]
first_released: "<=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "CALS raster"
  pronom: ["x-fmt/28"]
  wikidata: []
  loc: []
  dexvert: ["cals"]
opened_by: "library"
status: researched
needs: []
---

# CALS raster

CALS raster is a collection of image file formats developed by the U.S. Department of Defense as part of the CALS initiative.

CALS stands for Continuous Acquisition and Life-cycle Support (new name), or Computer Aided Acquisition and Logistics Support (old name).

## How to recognise it

A file of type 1 starts with text such as `srcdocid:` or `rorient:`, in lines of 128 characters filled with spaces.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Type 1 | <=1990 | One black and white picture after a text header | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/cals/egff.htm), [x-fmt/28](https://pronom.nationalarchives.gov.uk/x-fmt/28) |
| Type 2 | <=1991 | Adds several pages, and pictures cut into squares of 512 pixels | as above |
| Type 3 | not found | [NIFF](../n/niff-navy-image-file-format.md) | [GDAL](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/cals.rst) |
| Type 4 | not found | [JEDMICS C4](../j/jedmics-c4.md) | as above |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes type 1 |
| ImageMagick | reads and writes type 1 |
| Canvas 5 (closed; run by dexvert) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CALS Raster File Format Summary](https://www.fileformat.info/format/cals/egff.htm), from the Encyclopedia of Graphics File Formats
- [GDAL: CALS](https://gdal.org/drivers/raster/cals.html)
- [FIPS PUB 194](http://www.itl.nist.gov/fipspubs/fip194.txt), about type 2
### More links
- [Wikipedia: CALS Raster file format](https://en.wikipedia.org/wiki/CALS_Raster_file_format)

## Samples

- [dexvert samples: cals](https://sembiance.com/fileFormatSamples/image/cals/)
- [CALSS1.RAS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FCALS%2FCALSS1.RAS), [CALSS2.RAS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FCALS%2FCALSS2.RAS), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

There is no original program: this is a standard for exchanging scanned drawings and pages.

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md): the packing of the picture
- [NIFF](../n/niff-navy-image-file-format.md) and [JEDMICS C4](../j/jedmics-c4.md): types 3 and 4
- [TRIF tiled raster](../t/trif-tiled-raster.md): another raster format for technical drawings

## Technical specification

What the ArchiveTeam wiki says:

### Format

There are two main formats (Type 1 and Type 2), and two more that have also been placed under the CALS umbrella.

#### Type 1

- Filename extension: .ct1 (MIL-PRF-28002C), .cal (MIL-PRF-28002B)

Type 1 files have a 2048-byte ASCII header, consisting of up to 16 128-byte header fields. The rest is filled with spaces. Those needed to read the picture are `rtype:` (1), `rpelcnt:` (width and height, with a comma between them), `rdensty:` (pixels per inch) and `rorient:` (two angles: the direction of the pixels in a row, and that of the rows; `000,270` is the usual one, from left to right and from top to bottom).

Bi-level image data follows, which always uses [CCITT Group 4](../c/ccitt-group-4.md) compression.

There are two versions of Type 1 format: one defined in MIL-PRF-28002B, and one defined in MIL-PRF-28002C.

#### Type 2

- Description: Office Document Architecture (ODA) Raster Document Application Profile (DAP)
- Filename extension: .ct2

Type 2 is a more complex format, which adds support for multiple images, uncompressed images, and other things.

#### Type 3

- Description: Navy Image File Format (NIFF)
- Filename extension: .ct3, .nif

Refer to [NIFF (Navy Image File Format)](../n/niff-navy-image-file-format.md).

#### Type 4

- Description: JEDMICS C4
- Filename extension: .ct4, .c4

Refer to [JEDMICS C4](../j/jedmics-c4.md).

## Open questions and notes

- The links to the military standards (MIL-PRF-28002C, MIL-STD-1840C) no longer open or refuse automated readers. EverySpec has [a page on MIL-PRF-28002C](https://everyspec.com/MIL-PRF/MIL-PRF-010000-29999/MIL-PRF-28002C_4830/) of 30 September 1997; its link to the PDF gave an error to our reader.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CALS_raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CALS_raster), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [dexvert: `src/format/image/cals.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cals.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 78
- [CALS Raster File Format Summary](https://www.fileformat.info/format/cals/egff.htm)
- [ImageMagick: `cals.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/cals.c)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
