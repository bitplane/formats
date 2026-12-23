---
id: os-2-icon
name: "OS/2 Icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM", "Microsoft"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "OS/2 Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["icoOS2"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# OS/2 Icon

An icon for OS/2, in colour or in black and white. It is a relative of the OS/2 [BMP](../b/bmp.md), and is not like the [Windows icon](../i/ico.md). Programs can also have such icons inside them.

## How to recognise it

Begins with `CI` (colour) or `IC` (black and white). Many files are [bitmap arrays](../o/os-2-bitmap-array.md) instead, even with one icon: these begin with `BA`, and have `CI` or `IC` at offset 14. The extension is `.ico`, as in Windows.

Names other tools give it: `OS/2 icon`, `OS/2 graphic array`, `OS/2 Bitmap Graphics Array`, `deark: os2bmp (OS/2 Icon)`, `deark: os2bmp (OS/2 Color Icon)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes icons; takes bitmap arrays apart first |
| [XIcon](http://cd.textfiles.com/hobbesos29804/disk1/ICONS/XICON10.ZIP) (old) | listed by the ArchiveTeam wiki |
| Image Alchemy | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OS/2 Presentation Manager Programming Reference Guide, Vol III](http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm) ([archived copy](https://web.archive.org/web/20151028105849/http://www.fileformat.info/format/os2bmp/spec/902d5c253f2a43ada39c2b81034f27fd/view.htm))

### More links

- [OS/2 Bitmap File Format Summary](https://www.fileformat.info/format/os2bmp/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

#### BA/CI
(Most, but not all, of the icons at these locations use BA/CI format.)
- <http://ftp.sunet.se/pub/OS2/hobbes/multimedia/images/icons/> ([archived copy](https://web.archive.org/web/20151028105851/http://ftp.sunet.se/pub/OS2/hobbes/multimedia/images/icons/))
- <http://cd.textfiles.com/hobbesos29804/disk1/ICONS/>
- <http://cd.textfiles.com/hobbesos29503/ICONS/>
- Some icon collections can be found at <http://kimludvigsen.dk/os2/os2/graphx/index.php> ([archived copy](https://web.archive.org/web/20140515105835/http://kimludvigsen.dk:80/os2/os2/graphx/index.php))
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

- [OS/2 pointer](../o/os-2-pointer.md): the same layout with another signature
- [OS/2 bitmap array](../o/os-2-bitmap-array.md): several icons in one file
- [OS/2 2.x BMP](../o/os-2-2-x-bmp.md)

## Technical specification

The headers are those of an OS/2 bitmap. The first bitmap is black and white and holds two masks, one above the other. With them, every pixel is black or white, see-through, or the opposite of what is behind it.

A colour icon has a second bitmap, with its own headers, for the colours. The icon editor of 32-bit OS/2 writes only colour icons.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/OS/2_Icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OS/2_Icon), CC0
- [deark: `modules/os2bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/os2bmp.c)
- <https://www.fileformat.info/format/os2bmp/egff.htm>
