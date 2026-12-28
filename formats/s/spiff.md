---
id: spiff
name: "SPIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg", "spf"]
mime_types: ["image/jpeg"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "SPIFF"
  pronom: ["fmt/112", "fmt/113"]
  wikidata: []
  loc: ["fdd000019"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# SPIFF

Still Picture Interchange File Format (SPIFF) is an image file format based on the [JPEG](../j/jpeg.md) interchange format. It supports both lossy and lossless compression. It is not widely used.

It overlaps the JPEG standard. Some SPIFF files are valid JPEG files, and those that are will most likely be displayed correctly by a typical JPEG/[JFIF](../j/jfif.md) viewer, even if it knows nothing about SPIFF.

It also supports additional image types and compression schemes that are incompatible with JPEG.

## How to recognise it

A SPIFF file that uses JPEG compression should use file extension .jpg; otherwise .spf.

Valid SPIFF files begin with `FF D8 FF E8 ?? ?? 'S' 'P' 'I' 'F' 'F' 00`.

## Versions and variants

| Version | PRONOM |
|---|---|
| 1.0 | [fmt/112](https://pronom.nationalarchives.gov.uk/fmt/112) |
| 2.0 | [fmt/113](https://pronom.nationalarchives.gov.uk/fmt/113) |

The standard is ISO/IEC 10918-3 of 1997, also published as ITU-T T.84 of 1996. An addition from 1999 lets new kinds of compression be registered.

## What opens it


| Program | What it does |
|---|---|
| [CharLS](https://github.com/team-charls/charls), open source library | reads and writes the header, for pictures packed as JPEG-LS only |
| JPEG decoders | partial: "some SPIFF files are valid JPEG files"; other codings unread |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.84](https://www.itu.int/rec/T-REC-T.84/en): the standard; SPIFF is Annex F
- [Library of Congress: SPIFF](https://www.loc.gov/preservation/digital/formats/fdd/fdd000019.shtml)
- [ISO catalogue entry](http://www.iso.org/iso/catalogue_detail.htm?csnumber=30961) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

A published standard. No program that writes it was found.

## Related formats

- [JFIF](../j/jfif.md): the simpler format that most programs use
- [JPEG](../j/jpeg.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format

SPIFF files contain a JPEG APP8 segment, with an identifier of "SPIFF".

#### Compression schemes

| Code | Compression scheme |
|---|---|
| 0 | Uncompressed |
| 1 | Rec T.4 [MH](https://fileformats.archiveteam.org/wiki/Modified_Huffman) (1-dimensional [CCITT Group 3](../c/ccitt-group-3.md)) |
| 2 | Rec T.4 [MR](https://fileformats.archiveteam.org/wiki/Modified_READ) (2-dimensional [CCITT Group 3](../c/ccitt-group-3.md)) |
| 3 | Rec T.6 [MMR](https://fileformats.archiveteam.org/wiki/Modified_Modified_READ) ([CCITT Group 4](../c/ccitt-group-4.md)) |
| 4 | [JBIG](../j/jbig.md) |
| 5 | [JPEG](../j/jpeg.md) (restricted to a few widely-supported varieties) |
| 6 | [JPEG-LS](../j/jpeg-ls.md) |

### Header

From the source of CharLS. The header stands in a segment `FF E8`, after the name `SPIFF` and a zero byte. Numbers are big-endian.

| Size | Meaning |
|---|---|
| 1 + 1 | version, before and after the point |
| 1 | profile: 0 = none, 1 = continuous tone, base, 2 = continuous tone, progressive, 3 = black and white fax, 4 = continuous tone fax |
| 1 | number of colour parts |
| 4 | height |
| 4 | width |
| 1 | colour space |
| 1 | bits for each part of a pixel |
| 1 | compression, see above |
| 1 | unit of the resolution |
| 4 | vertical resolution |
| 4 | horizontal resolution |

Colour spaces: 0 and 15 = black and white (0 is black in one, white in the other), 1, 3 and 4 = kinds of YCbCr, 8 = grey, 9 = PhotoYCC, 10 = RGB, 11 = CMY, 12 = CMYK, 13 = YCCK, 14 = CIELab. More entries can follow the header, up to one that marks the end of the list.

## Open questions and notes

- a published standard (ITU-T T.84)
- most files hold ordinary JPEG
- PNGCrushCS's Spiff entry hands the packed data back as grey pixels without decoding it, so it is not counted as a reader
- `.spf` is also a pattern of [Stoll's knitting programs](../s/stoll-create-files.md) and of the cross stitch program [Stitch](../s/stitch-spf-pattern.md).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SPIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SPIFF), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Spiff/SpiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Spiff/SpiffFile.cs)
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000019.shtml>
- <https://www.fileformat.info/format/spiff/egff.htm>
- CharLS, [`jpeg_stream_reader.cpp`](https://github.com/team-charls/charls/blob/b8b68a61059226d306f064b8e42186b03ede8319/src/jpeg_stream_reader.cpp) and [`public_types.h`](https://github.com/team-charls/charls/blob/b8b68a61059226d306f064b8e42186b03ede8319/include/charls/public_types.h)
