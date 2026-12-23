---
id: os-2-icon
name: "OS/2 Icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "OS/2 Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["icoOS2"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# OS/2 Icon

OS/2 Icon is an icon format related to OS/2 [BMP](../b/bmp.md). It is a member of the [OS/2 bitmap family](https://fileformats.archiveteam.org/wiki/OS/2_bitmap_family) of formats. It is very similar to [OS/2 Pointer](../o/os-2-pointer.md) format. It is not particularly similar to [Windows ICO](../i/ico.md) format.

There is a color format, and a bi-level format. Multiple icons may be stored in the same file using the "[bitmap array](../o/os-2-bitmap-array.md)" ("BA") container format. The BA format may be used even when the file contains only one icon.

OS/2 icons are sometimes embedded as resources in OS/2 [Linear Executable](https://fileformats.archiveteam.org/wiki/Linear_Executable) files.

## How to recognise it

An OS/2 Icon file may begin with ASCII characters "`CI`" (color), or "`IC`" (bi-level).

Or, it may begin with "`BA`", and have "`CI`" or "`IC`" at offset 14.

Names other tools give it: `OS/2 icon`, `OS/2 graphic array`, `OS/2 Bitmap Graphics Array`, `deark: os2bmp (OS/2 Icon)`, `deark: os2bmp (OS/2 Color Icon)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: icons and pointers to PNG; bitmap arrays are split up first |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XIcon](http://cd.textfiles.com/hobbesos29804/disk1/ICONS/XICON10.ZIP) (old software, untested)
- [deark](https://entropymine.com/deark/)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [OS/2 Presentation Manager Programming Reference Guide, Vol III](http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm)

### More links

- [OS/2 Bitmap File Format Summary](https://www.fileformat.info/format/os2bmp/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

#### BA/CI
(Most, but not all, of the icons at these locations use BA/CI format.)
- <http://ftp.sunet.se/pub/OS2/hobbes/multimedia/images/icons/>
- <http://cd.textfiles.com/hobbesos29804/disk1/ICONS/>
- <http://cd.textfiles.com/hobbesos29503/ICONS/>
- Some icon collections can be found at <http://kimludvigsen.dk/os2/os2/graphx/index.php>
- [ICONSOS2.ZIP](http://cd.textfiles.com/640swstudio/OS2/ICONSOS2.ZIP)
#### BA/IC
- [YAOS181.ZIP](http://cd.textfiles.com/hobbesos29804/disk2/SHELLUTL/YAOS181.ZIP) → yaos.ico
#### CI
- [XICON10.ZIP](http://cd.textfiles.com/hobbesos29804/disk1/ICONS/XICON10.ZIP) → test/*.ico
- [VISAGEIC.ZIP](http://cd.textfiles.com/hobbesos29804/disk1/ICONS/VISAGEIC.ZIP) → toolsfop.ico, cwicon.ico
#### IC
- [2736.ZIP](http://cd.textfiles.com/libris/GRAPHICS/WINDOWS/2736.ZIP) - The 288-byte ICO files are in IC format. For example MOUSE.ICO, PC2PC.ICO.
#### Various
- [OS/2 BBS Files Archive](https://archive.org/details/OS2BBS) → 25-Icons.zip
- [dexvert samples: icoOS2](https://sembiance.com/fileFormatSamples/image/icoOS2/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OS/2_Icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Icon), CC0
- [deark: `modules/os2bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bmp.c)
