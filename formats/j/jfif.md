---
id: jfif
name: "JFIF"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg", "jfif", "jfi"]
mime_types: ["image/jpeg"]
platforms: []
developers: ["Eric Hamilton, C-Cube Microsystems"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "JFIF"
  pronom: ["fmt/42", "fmt/43", "fmt/44"]
  wikidata: ["Q26329975"]
  loc: ["fdd000018"]
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# JFIF

JFIF (JPEG File Interchange Format) is a standard that defines a portable subset of the [JPEG](../j/jpeg.md) file format. Most of the JPEG files in existence conform to JFIF.

JFIF defines JPEG application segments which serve to identify JFIF files, and to store a small amount of metadata: the pixel density, and a thumbnail image.

The presence of a JFIF segment implies that:
- If the image has three components, its color format is YCbCr, using a conversion formula given in the specification. If it has one component, its color format is grayscale.
- The image has a particular orientation.
- If the image is subsampled, it uses a particular subsampling position.

JFIF was developed based on a draft version of the JPEG standard, which is how it can predate JPEG's official 1992 publication date.

## How to recognise it

Valid JFIF files begin with  `FF D8 FF E0 ?? ?? 'J' 'F' 'I' 'F' 00`. Some technically-invalid files exist in which the JFIF segment has been relocated, and for them this signature will not match.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.00 | not known | Little is known about it | [fmt/42](https://pronom.nationalarchives.gov.uk/fmt/42), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JFIF) |
| 1.01 | 10 December 1991 | May have moved the position of reduced-size colour samples to the centre | [fmt/43](https://pronom.nationalarchives.gov.uk/fmt/43), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JFIF) |
| 1.02 | 1 September 1992 | Added the optional `JFXX` segment, for thumbnails that are not plain 24-bit RGB | [specification](http://www.textfiles.com/programming/FORMATS/jpegjfif), [fmt/44](https://pronom.nationalarchives.gov.uk/fmt/44) |
| ITU-T T.871 | May 2011 | Formal standard, essentially version 1.02. An erratum followed in March 2013 | [ITU](https://www.itu.int/rec/T-REC-T.871/en), [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000018.shtml) |
| ISO/IEC 10918-5 | 2013 | Same text as T.871 | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000018.shtml) |
| "2.01" | about 2014 | Written by the Independent JPEG Group's software from release 9a for wide-gamut colour; no specification was found. Some faulty encoders also write 2.01 when they mean 1.02 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JFIF) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- JFIF 1.02:
  - [jfif3.pdf](https://www.w3.org/Graphics/JPEG/jfif3.pdf)
  - [JFIF description (Eric Hamilton, 1992-09-01)](http://www.textfiles.com/programming/FORMATS/jpegjfif)
  - [Archive of www.ijg.org/files/](https://web.archive.org/web/20011026132227/http://www.ijg.org/files/) → jfif.ps.gz, jfif.txt.gz
- Based on JFIF 1.02:
  - [ITU-T Rec. T.871](https://www.itu.int/rec/T-REC-T.871/en)
  - [ECMA TR/98](https://www.ecma-international.org/publications/techreports/E-TR-098.htm) ([archived copy](https://web.archive.org/web/20111018151836/http://www.ecma-international.org/publications/techreports/E-TR-098.htm))
  - [ISO/IEC 10918-5:2013](https://www.iso.org/standard/54989.html) (Not free to download)
- [JFIF 1.01](https://entropymine.com/archived/jpeg.jfif.doc.1.01.ps.Z)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JPEG_File_Interchange_Format)
- [JPEG File Interchange Format File Format Summary](https://www.fileformat.info/format/jpeg/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [JFIF poster](https://github.com/corkami/pics/blob/669facbb0b6a977f959ae6473b8346e98cf23f53/binary/JPG.png)
- [JFIF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FJFIF%2FJFIF.TXT): version 1.02, September 1992, by Eric Hamilton, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

See [JPEG](../j/jpeg.md).
- [MARBLES.JPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FJFIF%2FMARBLES.JPG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the compression and marker structure; "JPEG Interchange Format" means that, not JFIF
- [JNG](../j/jng.md): the JPEG data inside must follow JFIF colour rules
- [JPEG-HDR](../j/jpeg-hdr.md): adds its data to a JFIF file

## Technical specification

JFIF is a JPEG whose first segment, right after the start marker, is this one (big-endian):

| Size | Field |
|---|---|
| 2 | marker `FF E0` (APP0) |
| 2 | segment length, 16 + 3 × n: it counts its own two bytes but not the marker |
| 5 | `JFIF` and a zero byte |
| 2 | version, `01 02` for 1.02 |
| 1 | units: 0 none (the next two give the pixel shape), 1 dots per inch, 2 dots per cm |
| 2 + 2 | horizontal and vertical density |
| 1 + 1 | thumbnail width and height |
| 3 × n | thumbnail pixels, 24-bit RGB; n is thumbnail width × height, often 0 |

A second APP0 segment marked `JFXX` may follow from version 1.02 on. Pictures have one component (grey) or three (YCbCr, with the conversion given in the specification).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JFIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JFIF), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 222
- [JFIF 1.02 specification](http://www.textfiles.com/programming/FORMATS/jpegjfif), 1 September 1992
- [Library of Congress: fdd000018](https://www.loc.gov/preservation/digital/formats/fdd/fdd000018.shtml)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
