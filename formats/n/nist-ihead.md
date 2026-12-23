---
id: nist-ihead
name: "NIST IHead"
also_known_as: []
kinds: ["raster"]
extensions: ["pct"]
mime_types: []
platforms: []
developers: ["National Institute of Standards and Technology"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "NIST IHead"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# NIST IHead

NIST IHead format (sometimes called IHDR) is a raster graphics format associated with some image databases published by NIST (National Institute of Standards and Technology). The databases are not generally available for free, but some sample files are.

IHead is not a very complex format, and it seems to be adequately documented. But it is still confusing, because every NIST database uses a different variant of it, and because everything associated with these databases seems to have multiple names.

The image may uncompressed, or use one of many compression algorithms. Compression code 0 means uncompressed, 2 is [CCITT Group 4](../c/ccitt-group-4.md), and 6 is modified [Lossless JPEG](../l/lossless-jpeg.md).

## How to recognise it

Some or all files begin with ASCII "`288`", followed by five `0x00` bytes. This is a decimal representation of the header size.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| NIST NBIS image library (C, public domain) | decodes the picture: ReadBinaryRaster and ReadIheadRaster load an IHead file into memory |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- The NIST databases and samples may include software (C source code) to read the format used in that database. For example, [prints4.tar.Z](ftp://sequoyah.ncsl.nist.gov/pub/databases/data/prints4.tar.Z) includes an ihdr2sun.c file to convert to [Sun Raster](../s/sun-raster.md) format.

## Documentation

- Notes: Users' guide to NIST Special Database 2, section 2.2

### More links

- [NIST Special Database 4](http://www.nist.gov/srd/nistsd4.cfm)
  - [prints4.txt](ftp://sequoyah.ncsl.nist.gov/pub/databases/data/prints4.txt) - Information about NIST Special Database 4 - Fingerprint Samples
- [NIST Special Database 14](http://www.nist.gov/srd/nistsd14.cfm)
  - [prints14.txt](ftp://sequoyah.ncsl.nist.gov/pub/databases/data/prints14.txt) - Information about Image Samples from NIST Special Database 14
- [NIST Imaging Database 2 - Structured Forms Database Users' Guide (NIST Special Database 2)](http://www.nist.gov/srd/upload/nistsp2.pdf), §2.2: Image File Format
- [NIST Imaging Database 4 - Fingerprint Database (NIST Special Database 4)](http://www.nist.gov/srd/upload/Spec-db-4-2.pdf)
- [NIST Imaging Database 2 - Structured Forms Database Users' Guide (NIST Special Database 6)](http://www.nist.gov/srd/upload/Spec-db-6.pdf)

## Samples

- Some of the files at <ftp://sequoyah.ncsl.nist.gov/pub/databases/data/>, such as [prints4.tar.Z](ftp://sequoyah.ncsl.nist.gov/pub/databases/data/prints4.tar.Z)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's NistIHead entry uses a made-up "NIST" header
- not credited

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/NIST_IHead>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NIST_IHead), CC0
- <https://raw.githubusercontent.com/lessandro/nbis/master/imgtools/src/lib/image/readihdr.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 290
- <http://www.nist.gov/srd/upload/nistsp2.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NistIHead`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NistIHead)
