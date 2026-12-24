---
id: pcpaint-clp
name: "PCPaint CLP"
also_known_as: []
kinds: ["raster"]
extensions: ["clp"]
mime_types: []
platforms: ["DOS"]
developers: ["John Bridges, Microtex Industries"]
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PCPaint CLP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PCPaint CLP

PCPaint CLP (PCPaint clipping format) is one of the image file formats used by some versions of the PCPaint software for MS-DOS. The image may be uncompressed, or compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

Note that some files with a .clp extension are in [PCPaint PIC / Pictor](../p/pcpaint-pic.md) format, and not the CLP format described in this article.

## How to recognise it

Not recorded yet.

## Versions and variants

The header is 11 or 13 bytes long. Nobody has recorded which program versions wrote which.

## What opens it

| Program | What it does |
|---|---|
| deark | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PCPaint 3.1](http://www.shdon.com/software/pcpaint)

## Documentation

### More links

- [Pictor PC Paint File Format Summary](https://www.fileformat.info/format/pictor/egff.htm) from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats), "Clipping format" section

## Samples

- [GRASP GL](https://fileformats.archiveteam.org/wiki/GRASP_GL) files often contain embedded CLP files.
- [dexvert samples: pcPaint](https://sembiance.com/fileFormatSamples/image/pcPaint/)

## Original software

None recorded yet.

## Related formats

- [PCPaint PIC](../p/pcpaint-pic.md): the full-picture format of the same programs
- [PCPaint BSAVE](../p/pcpaint-bsave.md): the earliest PCPaint format

## Technical specification

The header has numbers of 2 bytes, low byte first: the file size, the width, the height, and the x and y position. Byte 10 is the code for bits and planes, and plain pixels follow at 11. If byte 10 is `FF`, the pixels are packed: byte 11 is the code, byte 12 the marker of the runs, and the packed bytes start at 13, without the 5 bytes that start a block in a PIC file. The code, the runs and the order of rows are the same as in [PCPaint PIC](../p/pcpaint-pic.md).

What the ArchiveTeam wiki says:

### Format

CLP is similar to [PIC](../p/pcpaint-pic.md) format, but has a smaller (11- or 13-byte) header, and some other differences:
- In CLP files, the first two bytes represent the file size. In PIC format, they are always `0x34 0x12`.
- CLP files never contain palette information.
- Compressed CLP files have just one RLE block, while PIC files may have multiple blocks.

In pathological cases (if the file size is exactly 0x1234 bytes, and certain other conditions hold), it could be difficult to tell which of these formats a file uses.

Some documentation says that the "bits per pixel" fields contain simply the number of bits per pixel, but evidence suggests the number is actually a code, using the same format as the byte at offset 10 in PIC files.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCPaint_CLP), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/pcpaint.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcpaint.c)
