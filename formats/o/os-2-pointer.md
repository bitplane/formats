---
id: os-2-pointer
name: "OS/2 Pointer"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ptr"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM", "Microsoft"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1988; the year of OS/2 1.1, the first with windows"
registry_ids:
  just_solve: "OS/2 Pointer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["os2Pointer"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# OS/2 Pointer

A mouse pointer for OS/2, in colour or in black and white. The layout is the same as in an [OS/2 icon](../o/os-2-icon.md), with another signature.

## How to recognise it

Begins with `CP` (colour) or `PT` (black and white). A few files are [bitmap arrays](../o/os-2-bitmap-array.md) instead: these begin with `BA`, and have `CP` or `PT` at offset 14. The extension is `.ptr`.

Names other tools give it: `OS/2 Pointer`, `deark: os2bmp (OS/2 Color Pointer)`, `deark: os2bmp (OS/2 Pointer)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes pointers; takes bitmap arrays apart first |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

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

- [OS/2 icon](../o/os-2-icon.md): the same layout with another signature
- [OS/2 bitmap array](../o/os-2-bitmap-array.md): several pointers in one file
- [OS/2 2.x BMP](../o/os-2-2-x-bmp.md)

## Technical specification

The headers are those of an OS/2 bitmap. They also give the hot spot, the point of the picture that does the clicking. The first bitmap is black and white and holds two masks, one above the other, so its height is twice that of the pointer. A colour pointer has a second bitmap, with its own headers, for the colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OS/2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Pointer), CC0
- [deark: `modules/os2bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bmp.c)
- <https://www.fileformat.info/format/os2bmp/egff.htm>
