---
id: pcpaint-bsave
name: "PCPaint BSAVE"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "PCPaint BSAVE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bsaveCompressed"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# PCPaint BSAVE

PCPaint BSAVE refers to a raster image format associated with the PCPaint family of software. For more information about PCPaint and its other formats, see [PCPaint PIC](../p/pcpaint-pic.md).

It is really a set of two formats, which we might call "standard" and "compressed".

## How to recognise it

Standard:

The only way to distinguish standard PCPaint BSAVE from other [BSAVE](../b/bsave-image.md) files is by the presence of the "`PCPaint V1.0`" or "`PCPaint V1.5`" signature, usually at offset 8007.

Compressed:

Known files start with bytes `fd 00 b8 00 00 00 00 00 40 02 00 ?? ?? 00 20`, though this might not account for all possible files. A less strict signature would be just the first 7 bytes.

The ASCII string "`PCPaint V1.5`" very likely appears somewhere in the file, but it is theoretically possible for it to be messed up by the compression.

Names other tools give it: `deark: bsave_cmpr`.

## Versions and variants

| Variant | Program version | What changed | Source |
|---|---|---|---|
| Standard | from 1.0 | an ordinary BSAVE screen, usually with `PCPaint V1.0` or `V1.5` near the end | ArchiveTeam wiki |
| Compressed | from 1.5 | blocks compressed as in PCPaint PIC | ArchiveTeam wiki; [deark: `modules/pcpaint.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcpaint.c) |

## What opens it

| Program | What it does |
|---|---|
| deark | reads both; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PCPaint/Pictor: Refer to [PCPaint PIC](../p/pcpaint-pic.md). Most PCPaint software can read compressed format, but perhaps only the hard-to-find v1.5 can create it.

## Documentation

- [Pictor PC Paint File Format Summary](https://www.fileformat.info/format/pictor/egff.htm) from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) - Section named "BSAVE format"

## Samples

Standard:
- [PC Paint 1.00A, at WinWorld](https://winworldpc.com/product/pc-paint/100a) → *.PIC
Compressed:
- [PC Paint 2.x, at WinWorld](https://winworldpc.com/product/pc-paint/2x) - About half of the included .PIC files are compressed BSAVE.
- [dexvert samples: bsaveCompressed](https://sembiance.com/fileFormatSamples/image/bsaveCompressed/)

## Original software

- PCPaint for DOS, versions [1.00A](https://winworldpc.com/product/pc-paint/100a) and [2.x](https://winworldpc.com/product/pc-paint/2x) at WinWorld. The wiki says perhaps only version 1.5 could write the compressed kind.

## Related formats

- [BSAVE image](../b/bsave-image.md): the parent format
- [PCPaint PIC](../p/pcpaint-pic.md): same compression

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

#### Standard

Standard PCPaint BSAVE is a subformat and extension of [BSAVE Image](../b/bsave-image.md) format.

The signature "`PCPaint V1.0`" or "`PCPaint V1.5`" usually appears in the file, usually at offset 8007. Following it are two bytes: one giving the palette (0 to 5), and one giving the color of the first palette entry (0 through 15).

Note that the version number in the signature does not necessarily indicate the version of PCPaint that created the file.

The extension does not appear in all BSAVE files created by PCPaint. It depends on the image type and PCPaint version.

#### Compressed

Compressed PCPaint BSAVE was introduced in PCPaint 1.5. It looks superficially like a BSAVE format, but it may be better to think of it as a special compressed file format. It can be decompressed to standard PCPaint BSAVE format in a straightforward manner.

It is identified by the "data size" field (two bytes at offset 5) being 0.

Starting at offset 11 is a sequence of compressed blocks, each with a 5-byte header, with the same format as in [PCPaint PIC](../p/pcpaint-pic.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCPaint_BSAVE>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCPaint_BSAVE), CC0
- [deark: `modules/pcpaint.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcpaint.c)
