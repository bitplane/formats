---
id: jfif
name: "JFIF"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg", "jfif", "jfi"]
mime_types: ["image/jpeg"]
platforms: []
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "JFIF"
  pronom: ["fmt/42", "fmt/43", "fmt/44"]
  wikidata: ["Q26329975"]
  loc: ["fdd000018"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "samples"]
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

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JPEG File Interchange Format | 1.00 | [fmt/42](https://pronom.nationalarchives.gov.uk/fmt/42) |
| JPEG File Interchange Format | 1.01 | [fmt/43](https://pronom.nationalarchives.gov.uk/fmt/43) |
| JPEG File Interchange Format | 1.02 | [fmt/44](https://pronom.nationalarchives.gov.uk/fmt/44) |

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
  - [Archive of www.ijg.org/files/](https://web.archive.org/web/20011026132227/<http://www.ijg.org/files/)> → jfif.ps.gz, jfif.txt.gz
- Based on JFIF 1.02:
  - [ITU-T Rec. T.871](https://www.itu.int/rec/T-REC-T.871/en)
  - [ECMA TR/98](https://www.ecma-international.org/publications/techreports/E-TR-098.htm)
  - [ISO/IEC 10918-5:2013](https://www.iso.org/standard/54989.html) (Not free to download)
- [JFIF 1.01](https://entropymine.com/archived/jpeg.jfif.doc.1.01.ps.Z)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JPEG_File_Interchange_Format)
- [JPEG File Interchange Format File Format Summary](https://www.fileformat.info/format/jpeg/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [JFIF poster](https://github.com/corkami/pics/blob/master/binary/JPG.png)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Don't confuse JPEG File Interchange Format with JPEG Interchange Format. The former is JFIF; the latter means approximately the same thing as [JPEG](../j/jpeg.md).

### Versions

- The original version (let's call it JFIF 1.00) must have existed in some form, but little seems to be known about it.

- JFIF 1.01 (1991-12-10) may have changed the subsampling position to centered.

- JFIF 1.02 (1992-09-01) added an optional JFXX segment, capable of storing a compressed thumbnail image.

- JFIF 2.xx (~2014): Starting with version 9a, the Independent JPEG Group's software supports "JFIF 2.01" (e.g. using `cjpeg -bgycc`), which apparently implies that the image uses "big gamut YCC". We have not located any specifications for this JFIF version. Note that some buggy JFIF encoders have been known to label a file as version 2.01, when 1.02 was intended.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JFIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JFIF), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 222
