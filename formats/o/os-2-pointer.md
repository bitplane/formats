---
id: os-2-pointer
name: "OS/2 Pointer"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ptr"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: "OS/2 Pointer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["os2Pointer"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# OS/2 Pointer

OS/2 Pointer is a cursor graphics format related to OS/2 [BMP](../b/bmp.md). It is a member of the [OS/2 bitmap family](https://fileformats.archiveteam.org/wiki/OS/2_bitmap_family) of formats. It is very similar to [OS/2 Icon](../o/os-2-icon.md) format.

Some Pointer files use the [OS/2 Bitmap Array](../o/os-2-bitmap-array.md) container format, though this does not seem to be very common.

## How to recognise it

An OS/2 Pointer file may begin with ASCII characters "`CP`" (color), or "`PT`" (bi-level).

Or, it may begin with "`BA`" (see [OS/2 Bitmap Array](../o/os-2-bitmap-array.md)), and have "`CP`" or "`PT`" at offset 14.

Names other tools give it: `OS/2 Pointer`, `deark: os2bmp (OS/2 Color Pointer)`, `deark: os2bmp (OS/2 Pointer)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

- [OS/2 Presentation Manager Programming Reference Guide, Vol III](http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm) ([archived copy](https://web.archive.org/web/20151028105849/http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm))

### More links

- [OS/2 Bitmap File Format Summary](https://www.fileformat.info/format/os2bmp/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [OS/2 BBS Files Archive](https://archive.org/details/OS2BBS) → 25-Icons.zip
- <http://cd.textfiles.com/hobbesos29804/disk1/CURSORS/>
- Some pointer sets can be found at <http://kimludvigsen.dk/os2/os2/graphx/index.php> ([archived copy](https://web.archive.org/web/20140515105835/http://kimludvigsen.dk:80/os2/os2/graphx/index.php))
- [prak1.rar](http://wp1028399.wp048.webpack.hosteurope.de/prak1.rar)
- [dexvert samples: os2Pointer](https://sembiance.com/fileFormatSamples/image/os2Pointer/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OS/2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Pointer), CC0
- [deark: `modules/os2bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bmp.c)
