---
id: windows-res
name: "Windows compiled resource file (RES)"
also_known_as: ["RES", "compiled resources"]
kinds: ["icon or cursor", "raster", "document, catalogue or container"]
extensions: ["res"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1993"
date_basis: "sourced limit: the 32-bit kind, on the disc of the Win32 SDK of July 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Windows compiled resource file (RES)

The output of the Microsoft resource compiler. It holds the icons, mouse pointers, bitmaps, fonts, menus and dialogs that the linker then puts into a program. This page is about the 32-bit kind and the pictures in it.

## How to recognise it

No signature that the description names.

## Versions and variants

- 32-bit files, described here
- 16-bit files of Windows 3 and older, with another head

## What opens it

| Program | What it does |
|---|---|
| - Development tools for Windows, such as the linker and the resource editor of Visual Studio | read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Microsoft, [Resource File Formats](https://learn.microsoft.com/en-us/windows/win32/menurc/resource-file-formats), [RESOURCEHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/resourceheader), [Resource Types](https://learn.microsoft.com/en-us/windows/win32/menurc/resource-types), [NEWHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/newheader), [RESDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/resdir), [ICONRESDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/iconresdir), [CURSORDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/cursordir), [LOCALHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/localheader) and [FONTGROUPHDR](https://learn.microsoft.com/en-us/windows/win32/menurc/fontgrouphdr)

## Samples

- [Win32 SDK, final release](https://archive.org/details/win32-sdk-final-release-nt-31), on the disc: `MSTOOLS/SAMPLES/SDKTOOLS/ANIEDIT/ANIDLGS.RES`
- [Windows 3.1 SDK](https://archive.org/details/windows-3.1-sdk), on the disc: `WINDEV/MSSETUP/BLDCUI/DIALOGS.RES`, from before the 32-bit kind

Neither file was opened for this page.

## Original software

Microsoft resource compiler (`rc.exe`), in the development kits:

- [Win32 SDK, final release](https://archive.org/details/win32-sdk-final-release-nt-31) (July 1993), `MSTOOLS/BIN/I386/RC.EXE` on the disc, for the 32-bit kind
- [Windows 3.1 SDK](https://archive.org/details/windows-3.1-sdk) (1992), `WINDEV/BIN/RC.EXE` on the disc, for the 16-bit kind
- [Windows 2.1 SDK](https://archive.org/details/windows-2-1-sdk) (1988), images of the floppy disks. Whether the compiler is on them was not checked

## Related formats

- [ICO](../i/ico.md) and [CUR](../c/cur.md)
- [BMP](../b/bmp.md)
- [Windows Animated Cursor](../w/windows-animated-cursor.md)
- [Windows font (FNT, FON)](../w/windows-fnt.md)

## Technical specification

Numbers have the low byte first. The file is a row of entries. Each entry begins at a multiple of 4 and has a head and data.

| Size | Meaning |
| --- | --- |
| 4 | size of the data, without filling |
| 4 | size of the head |
| 2 × n | kind: 0xFFFF and a number, or a text in UTF-16 that ends with 0 |
| 2 × n | name, stored in the same way |
| 0 or 2 | filling to a multiple of 4 |
| 4 | version of the data |
| 2 | flags, no longer used |
| 2 | language |
| 4 | version, free to use |
| 4 | free to use |

**Kinds with pictures:**

| Number | Content |
| --- | --- |
| 1 | one picture of a pointer: hot spot x and y (2 each), then the picture |
| 2 | bitmap |
| 3 | one picture of an icon |
| 7 | list of fonts |
| 8 | font, a complete `.fnt` file |
| 12 | list of the pictures of a pointer |
| 14 | list of the pictures of an icon |
| 21, 22 | moving pointer and icon, a complete `.ani` file |

**The picture** of an icon or pointer is stored as in an `.ico` file: `BITMAPINFO` with the colours, the coloured picture, then the mask with one bit for each pixel. Since Windows Vista it can also be a PNG.

**The list of an icon or pointer** comes behind its pictures:

| Size | Meaning |
| --- | --- |
| 2 | 0 |
| 2 | 1 icon, 2 pointer |
| 2 | number of pictures |
| 14 each | the pictures |

| Offset | Size | Meaning for an icon | Meaning for a pointer |
| --- | --- | --- | --- |
| 0 | 1 | width, 0 for 256 | width (2 bytes), 0 for 256 |
| 1 | 1 | height, 0 for 256 | |
| 2 | 1 | number of colours, 0 if more than 16 | height (2 bytes), 0 for 256 |
| 3 | 1 | 0 | |
| 4 | 2 | colour planes | the same |
| 6 | 2 | bits for each pixel | the same |
| 8 | 4 | size of the picture | the same |
| 12 | 2 | name (a number) of the entry of kind 3 or 1 | the same |

So an `.ico` file can be made again from the list and the pictures: the last field becomes the place in the file.

## Open questions and notes

- Microsoft's text calls the first field the size of the data and the second the size of the head. Its introduction names them in the other order. Here the order of the structure is given.
- Usual files start with an empty entry of 32 bytes: size of the data 0, size of the head 32. This isn't in the pages that were opened, it comes from general knowledge of the format.
- In the text of Microsoft a bitmap isn't described. It is commonly a BMP file without its first 14 bytes.
- The 16-bit kind isn't described here.

## Sources

- Date: [Win32 SDK, final release](https://archive.org/details/win32-sdk-final-release-nt-31)
- [Resource File Formats](https://learn.microsoft.com/en-us/windows/win32/menurc/resource-file-formats)
- [RESOURCEHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/resourceheader)
- [Resource Types](https://learn.microsoft.com/en-us/windows/win32/menurc/resource-types)
- [NEWHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/newheader)
- [RESDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/resdir)
- [ICONRESDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/iconresdir)
- [CURSORDIR](https://learn.microsoft.com/en-us/windows/win32/menurc/cursordir)
- [LOCALHEADER](https://learn.microsoft.com/en-us/windows/win32/menurc/localheader)
- [FONTGROUPHDR](https://learn.microsoft.com/en-us/windows/win32/menurc/fontgrouphdr)
