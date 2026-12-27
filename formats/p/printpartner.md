---
id: printpartner
name: "PrintPartner"
also_known_as: []
kinds: ["raster"]
extensions: ["gph"]
mime_types: []
platforms: ["DOS"]
developers: ["Acropolis Software"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PrintPartner"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# PrintPartner

PrintPartner is a desktop publishing program for MS-DOS. It was developed by Acropolis Software, and released mainly as freeware. It has a native .GPH graphics format.

## How to recognise it

TrID gives two beginnings: `PrintPartner Art v` for supplied pictures, and `PrintPartner v` with the text `User created picture file.` for pictures made by users.

## Versions and variants

The wiki links to program versions 1.1 and 2.0 (August 1992). No differences in the picture format were found.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PrintPartner
  - [PRNTPTNR.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHV_E/PRNTPTNR.ZIP) - v1.1
  - [PP20.ZIP](http://cd.textfiles.com/swheaven1/GRAPHICS/PP20.ZIP) - v2.0-1992-08-03
  - [PP20.ZIP](http://cd.textfiles.com/ibmgopher/PRINTER/PP20.ZIP) - v2.0-1992-08-18

## Documentation

The layout below is the only description found.

## Samples

- Some of the files at <http://cd.textfiles.com/powerpakgold/GRAPHC_F/>, such as [PP_ANML1.ZIP](http://cd.textfiles.com/powerpakgold/GRAPHC_F/PP_ANML1.ZIP) - See the [index](http://cd.textfiles.com/powerpakgold/GRAPHC_F/DIRX.LST).
- Some graphics are included with the PrintPartner software listed above.
- [dexvert samples: printPartnerGraphics](https://sembiance.com/fileFormatSamples/archive/printPartnerGraphics/)

## Original software

- PrintPartner 1.1 and 2.0 (August 1992) for DOS. The copies are linked above, in the list of software

None of them was opened for this page.

## Related formats

- [PrintPartner borders](../p/printpartner-borders.md)
- [PrintPartner font](../p/printpartner-font.md): from the same program
- [PrintPartner banner](../p/printpartner-banner.md): from the same program

## Technical specification

What the ArchiveTeam wiki says:

### GPH format details

This information is based on reverse engineering and guesswork. It may not be correct.

File:

| Field name | Type | Details |
|---|---|---|
| ID/comments | char[] | ASCII text |
| ID terminator | byte | = 0x1a |
| image_sequence | Image[] | See below |

Image:

| Field name | Type | Details |
|---|---|---|
| name_len | byte | Expected to be from 1 to 20. |
| name | char[20] | ASCII text, padded with spaces |
| cmpr_type | byte | 1=uncompressed, 2="RLE8", 3="RLE4" |
| height | byte | Image height in pixels |
| rowbytes | byte | width = rowbytes×8. The width is always a multiple of 8 pixels. Unused columns are expected to have all-white pixels. |
| image_data | byte[] | The size of this element must be calculated, in order to locate the next image. The way to do that depends on cmpr_type (see below). |

#### Uncompressed format

1 bit per pixel, white is 0. There is no header, or row padding. The size of the image_data element is height×rowbytes bytes.

#### RLE8 format

This is a byte-oriented compression scheme. It has a 2-byte header containing the number of compressed bytes. Add 2 to this value to get the size in bytes of the image_data element. After decompression, the data is in the "uncompressed" format described above. 

| Code byte (N) | Instructions |
|---|---|
| N ≤ 127 | Emit the next N bytes literally. |
| N ≥ 128 | Emit the next byte N−128 times. |

#### RLE4 format

This is a pixel-oriented compression scheme. There is a 2-byte header containing the number of 4-bit "nibbles". Each nibble encodes a run of white or black pixels. To calculate the size of the image_data element, divide the number of nibbles by 2, rounding up, and add 2.

Start with an all-white canvas.

| Code nibble (N) | Instructions |
|---|---|
| N ≤ 7 | Leave the next N pixels white. |
| N ≥ 8 | Make the next N−8 pixels black. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PrintPartner>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PrintPartner), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PrintPartner Graphic bitmaps)
