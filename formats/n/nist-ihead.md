---
id: nist-ihead
name: "NIST IHead"
also_known_as: ["IHDR"]
kinds: ["raster"]
extensions: ["pct"]
mime_types: []
platforms: []
developers: ["National Institute of Standards and Technology"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "NIST IHead"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# NIST IHead

Scanned pages and fingerprints in the databases of the American National Institute of Standards and Technology (NIST). It was made at NIST for sending such pictures between different computers.

## How to recognise it

Begins with the text `288` and five zero bytes. This is the length of the header, written as text. The wiki gives the extension `.pct`.

## Versions and variants

There are no version numbers. According to the ArchiveTeam wiki, each NIST database uses the format in a slightly different way.

## What opens it

| Program | What it does |
|---|---|
| [NBIS](https://github.com/lessandro/nbis) (C, NIST) | the owner's own library; reads and writes |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Documentation

- [Users' guide to NIST Special Database 2](https://www.nist.gov/system/files/documents/srd/nistsp2.pdf): section 2.2 has the layout
- [ihead.h](https://raw.githubusercontent.com/lessandro/nbis/3d3b05f0144b706bed56407957bc00779baf2fa5/imgtools/include/ihead.h), in NIST's own source code
- [NIST Special Database 4](https://www.nist.gov/srd/nist-special-database-4), fingerprints

## Samples

- Some of the files at <ftp://sequoyah.ncsl.nist.gov/pub/databases/data/>, such as [prints4.tar.Z](ftp://sequoyah.ncsl.nist.gov/pub/databases/data/prints4.tar.Z)

## Original software

None recorded yet.

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md), [Lossless JPEG](../l/lossless-jpeg.md): used for packing
- [Sun raster](../s/sun-raster.md): NIST's samples come with a program that converts to it

## Technical specification

The file begins with 8 bytes for the length of the header (288). The header has only text, in fields of fixed length:

| Field | Length |
|---|---|
| name or remark | 80 |
| date | 26 |
| width, height, bits per pixel, dots per inch | 8 each |
| kind of packing, packed length | 8 each |
| row length is a multiple of, unit size | 8 each |
| order of bits (0: highest bit first, 1: lowest first), order of bytes (0: high byte first, 1: low byte first) | 1 each |
| first column, value of white | 8 each |
| signed (0 no, 1 yes), order (0 by rows, 1 by columns), start (0 top, 1 bottom), direction (0 from the left, 1 from the right) | 1 each |
| file from which it was cut | 80 |
| place in that file | 8 and 8 |

The kinds of packing are 0 none, 1 fax Group 3, 2 fax Group 4, 5 run lengths, 6 lossless JPEG and 7 WSQ, a method for fingerprints.

The picture follows at offset 296. In run lengths ([rl.c](https://github.com/lessandro/nbis/blob/3d3b05f0144b706bed56407957bc00779baf2fa5/imgtools/src/lib/image/rl.c)) a byte stands for itself, except `90`. The byte after it is a count: 0 means one byte `90`, and any other number n means that the byte before is there n times in all, so it is repeated n − 1 times more. Runs go on from one row to the next.

## Open questions and notes

- NIST's old FTP server (`sequoyah.ncsl.nist.gov`) has the samples that the wiki names. FTP links were not checked.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NIST_IHead), CC0
- <https://raw.githubusercontent.com/lessandro/nbis/3d3b05f0144b706bed56407957bc00779baf2fa5/imgtools/src/lib/image/readihdr.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 290
- <http://www.nist.gov/srd/upload/nistsp2.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NistIHead`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NistIHead)
- Date: <https://raw.githubusercontent.com/lessandro/nbis/3d3b05f0144b706bed56407957bc00779baf2fa5/imgtools/include/ihead.h> (the file is dated 8 February 1990)
