---
id: spiff
name: "SPIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg", "spf"]
mime_types: ["image/jpeg"]
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "SPIFF"
  pronom: ["fmt/112", "fmt/113"]
  wikidata: []
  loc: ["fdd000019"]
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "samples", "original software", "reverse engineering"]
---

# SPIFF

Still Picture Interchange File Format (SPIFF) is an image file format based on the [JPEG](../j/jpeg.md) interchange format. It supports both lossy and lossless compression. It is not widely used.

It overlaps the JPEG standard. Some SPIFF files are valid JPEG files, and those that are will most likely be displayed correctly by a typical JPEG/[JFIF](../j/jfif.md) viewer, even if it knows nothing about SPIFF.

It also supports additional image types and compression schemes that are incompatible with JPEG.

## How to recognise it

A SPIFF file that uses JPEG compression should use file extension .jpg; otherwise .spf.

Valid SPIFF files begin with `FF D8 FF E8 ?? ?? 'S' 'P' 'I' 'F' 'F' 00`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Still Picture Interchange File Format | 1.0 | [fmt/112](https://pronom.nationalarchives.gov.uk/fmt/112) |
| Still Picture Interchange File Format | 2.0 | [fmt/113](https://pronom.nationalarchives.gov.uk/fmt/113) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| JPEG decoders | partial: "some SPIFF files are valid JPEG files"; other codings unread |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.84 Annex F](http://www.jpeg.org/public/spiff.pdf)
- [ITU-T Rec. T.86](http://www.itu.int/rec/T-REC-T.86) - Includes information about registration of SPIFF extensions
- [ITU-T Rec. T.87](http://www.itu.int/rec/T-REC-T.87/en) - Defines compression type 6 (JPEG-LS)
- ISO/IEC 10918: Digital compression and coding of continuous-tone still images
  - [ISO/IEC 10918-3:1997](http://www.iso.org/iso/catalogue_detail.htm?csnumber=25037) - Extensions
    - [ISO/IEC 10918-3:1997/Amd 1:1999](http://www.iso.org/iso/catalogue_detail.htm?csnumber=30961) - Provisions to allow registration of new compression types and versions in the SPIFF header
  - [ISO/IEC 10918-4:1999](http://www.iso.org/iso/catalogue_detail.htm?csnumber=25431) - Registration of JPEG profiles, SPIFF profiles, SPIFF tags, SPIFF colour spaces, APPn markers, SPIFF compression types and Registration Authorities (REGAUT)
    - [SO/IEC 10918-4:1999/Amd 1:2013](http://www.iso.org/iso/catalogue_detail.htm?csnumber=59454) - Application specific marker list

### More links

- [SPIFF File Format Summary](https://www.fileformat.info/format/spiff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

None recorded yet.

## Original software

- Best starting point available: nothing found yet
- Remark: a published standard

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

## Open questions and notes

- a published standard (ITU-T T.84)
- most files hold ordinary JPEG
- PNGCrushCS's Spiff entry hands the packed data back as grey pixels without decoding it, so it is not counted as a reader

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SPIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SPIFF), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Spiff/SpiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Spiff/SpiffFile.cs)
