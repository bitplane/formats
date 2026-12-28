---
id: sony-dsc-f1-cyber-shot-pmp
name: "Sony DSC-F1 Cyber-shot PMP"
also_known_as: []
kinds: ["camera raw"]
extensions: ["pmp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Sony"]
first_released: "1996"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Sony DSC-F1 Cyber-shot PMP

The picture format of the Sony DSC-F1, the first Cyber-shot camera, from 1996. It is a [JPEG](../j/jpeg.md) picture with a short header in front.

## How to recognise it

No signature was found. A JPEG picture (`FF D8`) starts at 124.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; the JPEG picture is copied out |
| XnView | named in its format list, depth unknown |
| Sony Digital Still Camera Album Utility 1.5 (Windows, Macintosh, closed) | the maker's program: opens the files and saves them as BMP, TIFF or JPEG |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

- [ExifTool](https://exiftool.org/): reads the header and can take out the JPEG picture
- [pmp2jpeg.py](https://gist.github.com/ramalho/ccd58b503ccd257f1a3408423f8dcef9): a short Python script that saves the JPEG picture

## Documentation

- [ExifTool: Sony PMP Tags](https://exiftool.org/TagNames/Sony.html): the header field by field
- [Optimal Conversion of DSC-F1 PMP to JPEG](https://mike.pub/20041015-pmp-to-jpeg): notes by an owner of the camera
- [PC Connecting Kit, operating instructions](https://archive.org/details/manualzilla-id-6977327): describes the Album Utility for Windows and Macintosh. Its album folders hold the pictures as `.pmp` files
- [Operating instructions of the camera](https://archive.org/details/manualzilla-id-6976913) and [Marketing specifications](https://archive.org/details/manualzilla-id-6976915) of the DSC-F1

## Samples

None recorded yet.

## Original software

- Digital Still Camera Album Utility 1.5 and a TWAIN driver by Sony, on a CD-ROM for Windows and Macintosh that came with the PC Connecting Kit. No copy was found

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

A header of 124 bytes and then a whole JPEG file. The start of the JPEG file is at 8 and its length at 12. The width is at 22, the height at 24, the way the camera was held at 27 and the quality at 29. A comment is at 52 and the date from 76. Exposure details follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cyber-shot>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SonyPmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SonyPmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 416
- <https://exiftool.org/TagNames/Sony.html>
- <https://mike.pub/20041015-pmp-to-jpeg>
- [PC Connecting Kit, operating instructions](https://archive.org/details/manualzilla-id-6977327)
