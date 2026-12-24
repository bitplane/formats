---
id: os-2-bitmap-array
name: "OS/2 Bitmap Array"
also_known_as: []
kinds: ["raster"]
extensions: ["bga", "bmp", "ico"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM", "Microsoft"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1987"
registry_ids:
  just_solve: "OS/2 Bitmap Array"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# OS/2 Bitmap Array

A file with several versions of one picture, icon or pointer for OS/2, for example for different screens. Each version is an OS/2 [BMP](../b/bmp.md), [icon](../o/os-2-icon.md) or [pointer](../o/os-2-pointer.md). Programs can also have such files inside them.

## How to recognise it

Begins with `BA`. The kind of the first picture is at offset 14: `BM`, `CI`, `IC`, `CP` or `PT`. The extension is `.bga`, but `.bmp` and `.ico` are also used.

## Versions and variants

The pictures inside can be of the OS/2 1.x or 2.x kind. The size of their headers shows which.

## What opens it

| Program | What it does |
|---|---|
| deark | takes the pictures out and decodes them |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OS/2 Presentation Manager Programming Reference Guide, Vol III](http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm) ([archived copy](https://web.archive.org/web/20151028105849/http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm))

- [OS/2 Bitmap](https://www.fileformat.info/format/os2bmp/egff.htm), Encyclopedia of Graphics File Formats

## Samples

#### BA/BM
- [CARDBMPS.ZIP](http://cd.textfiles.com/hobbesos29709/disk2/MULTIMED/BMP/CARDBMPS.ZIP) → 9S.BMP, DIAMOND.BMP, HEART.BMP, MASK.BMP, SPADE.BMP
- [MEMSZ128.ZIP](http://cd.textfiles.com/powerpakgold/OS2/MEMSZ128.ZIP) → MEMSIZE.BMP
#### BA/CI
- Refer to [OS/2 Icon](../o/os-2-icon.md).
- [dexvert samples: os2BitmapArray](https://sembiance.com/fileFormatSamples/archive/os2BitmapArray/)

## Original software

None recorded yet.

## Related formats

- [OS/2 icon](../o/os-2-icon.md), [OS/2 pointer](../o/os-2-pointer.md), [OS/2 2.x BMP](../o/os-2-2-x-bmp.md): what is inside
- [Windows icon](../i/ico.md): another format with several versions of a picture

## Technical specification

Numbers are little-endian. Every picture has a header of 14 bytes in front of its own headers:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | `BA` |
| 2 | 4 | size of the headers; often 0 |
| 6 | 4 | place of the next such header, from the start of the file, or 0 for the last |
| 10 | 2 | width of the screen that the picture is for |
| 12 | 2 | height of that screen |

A picture for any screen should come first. The place of the pixels in the headers of a picture also counts from the start of the whole file, not from the picture ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bmp.c)).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OS/2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Bitmap_Array), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 531
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 313
- <http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm>
- <https://www.fileformat.info/format/os2bmp/egff.htm>
