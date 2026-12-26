---
id: windows-visual-style
name: "Windows visual style"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["msstyles"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "date", "specification"]
---

# Windows visual style

The pictures, colours and measures with which Windows since XP draws its windows, buttons and other controls. A [desktop theme](../w/windows-desktop-theme.md) names the visual style to use.

## How to recognise it

A Windows program file (PE) without code, which holds only resources. One of them is called `PACKTHEM_VERSION` and is two bytes long.

## Versions and variants

- **Version 3**, Windows XP. The properties are text, as in an INI file. The pictures are bitmap resources.
- **Version 4**, Vista and later. The properties are binary records, and the pictures are PNG files. The test versions of Windows between the two use version 4 too, but some still with bitmaps.

## What opens it

| Program | What it does |
|---|---|
| [msstyleEditor](https://github.com/nptr/msstyleEditor/blob/0d33824d3213bb4fc65c7d5a68f3325825f72222/libmsstyle/PropertyStream.cs) (C#) | reads, changes and writes the styles of Vista and later |
| [libqmsstyles](https://github.com/Msstyles-Research-Institute/libqmsstyles/blob/e476d373410d8c5fae478e4c1cbe08dd68d73d7b/src/style.cpp) (C++) | library that reads version 4, with the styles of the test versions |
| [Wine](https://github.com/wine-mirror/wine/blob/4b6832c74120862389b8a273a68a00efd1fbc288/dlls/uxtheme/msstyles.c) (C) | reads version 3 and draws with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [msstyleEditor, format of the file](https://github.com/nptr/msstyleEditor/wiki/.msstyles-Format)
- [libqmsstyles, notes on the resources](https://github.com/Msstyles-Research-Institute/libqmsstyles/blob/e476d373410d8c5fae478e4c1cbe08dd68d73d7b/DOCUMENTATION.md)
- [Wine, reader of the text resources](https://github.com/wine-mirror/wine/blob/4b6832c74120862389b8a273a68a00efd1fbc288/dlls/uxtheme/uxini.c)

## Samples

Every Windows since XP has at least one, for example `aero.msstyles`.

## Original software

Windows.

## Related formats

- [Windows desktop theme](../w/windows-desktop-theme.md)
- [BMP](../b/bmp.md) and [PNG](../p/png.md), the pictures inside

## Technical specification

All numbers are stored low byte first. Text is UTF-16.

### Terms
A style is divided into classes such as `Button`. A class has parts, such as the push button or the check box, and a part has states, such as pressed. Properties belong to a class, a part and a state. Part 0 and state 0 stand for all parts and all states.

### Version 3

| Type | Name | Contents |
| --- | --- | --- |
| `PACKTHEM_VERSION` | 1 | two bytes, `03 00` |
| `COLORNAMES` | 1 | names of the colour schemes, each closed by a zero, with one more zero at the end |
| `SIZENAMES` | 1 | names of the sizes, in the same way |
| `FILERESNAMES` | 1 | names of the text resources, one for each pair of colour scheme and size |
| `TEXTFILE` | the names above, and `themes_ini` | the properties |
| bitmap | file name | the pictures |

The entry in `FILERESNAMES` is number of the colour scheme × count of sizes + number of the size.

A text resource has sections and lines `name = value`. The section names say where the properties belong: `[class]`, `[class(state)]`, `[class.part]` or `[class.part(state)]`. `application::` can stand before the class.

A property names a picture by its file name. To find the resource, `\`, `/` and `.` in the name are replaced by `_`.

### Version 4

| Type | Contents |
| --- | --- |
| `PACKTHEM_VERSION` | two bytes, `04 00` |
| `CMAP` | names of the classes, separated by at least two zero bytes; the place in the list is the number of the class |
| `BCMAP` | which class another one inherits from: a 32-bit count, then one number for each class. The numbers count from the class `globals`. A value that is not smaller than the count, mostly `FFFFFFFF`, means none |
| `VMAP` | names of the variants: a 32-bit count of characters, then the characters, filled up to a multiple of 4 |
| `VARIANT` | property records, one resource for each variant |
| `RMAP` | property records for the whole style, such as its name |
| `IMAGE` | PNG pictures, by number |
| `STREAM` | more pictures, such as the atlas for the window frames |

The bitmaps in the test versions of Windows lie in the normal bitmap resources.

A property record has a head of 32 bytes. It is followed by its data and filled up to a multiple of 8.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | which property |
| 4 | 4 | its type |
| 8 | 4 | class |
| 12 | 4 | part |
| 16 | 4 | state |
| 20 | 4 | number of a resource, or 0. If it isn't 0, no data follow, whatever the size says |
| 24 | 4 | 0 |
| 28 | 4 | size of the data, without the filling |

The records are sorted by class, then part, state and property. Windows refuses a file with another order, as the author of msstyleEditor writes.

| Type | Data |
| --- | --- |
| 200 | choice, 32 bits |
| 201 | text with a zero at the end |
| 202 | number, 32 bits |
| 203 | yes or no, 32 bits |
| 204 | colour: red, green, blue, 0 |
| 205 | margins: left, right, top, bottom |
| 206 | picture, by its resource number |
| 207 | size, 32 bits |
| 208 | place: x, y |
| 209 | rectangle: left, top, right, bottom |
| 210 | font, by its number in the string table |
| 211 | list of numbers, with a count before it |
| 213 | picture in `STREAM`, by its resource number |
| 240 | list of colours, 4 bytes each |

### Pictures
One picture holds all states of a part, beside or below each other. The property `ImageLayout` gives the direction and `ImageCount` the number. Without them there is one picture, and the direction is horizontal.

The PNG pictures of version 4 are not quite normal: their colours are [already multiplied by alpha](https://github.com/nptr/msstyleEditor/blob/0d33824d3213bb4fc65c7d5a68f3325825f72222/libmsstyle/ImageConverter.cs), which the PNG format doesn't foresee. A usual PNG viewer shows the half-transparent places too dark.

In version 3 a bitmap can have 32 bits for a pixel with an alpha value; Wine multiplies the colours by it before drawing. A bitmap without alpha can use magenta (255, 0, 255) as the transparent colour.

### Signature
At the end of the file [there can be a signature](https://github.com/nptr/msstyleEditor/blob/0d33824d3213bb4fc65c7d5a68f3325825f72222/libmsstyle/Signature.cs). The last 16 bytes are its head: `84692426` as a hexadecimal number, the length of the signature, the size of the file and 0. The signature itself lies just before the head.

## Open questions and notes

- The two readers disagree on type 240. msstyleEditor writes the colours as blue, green, red. libqmsstyles reads red first and moves on by one byte only for each colour, which looks like a slip.
- libqmsstyles reads the list of type 211 from the count on, so the count is the first number of its list.
- Newer versions of Windows are told apart by the names of their classes, not by a number in the file.
- Still to find: the resource AMAP and the ones added with Windows 8

## Sources

- Date: no source
- [Wine, drawing with a visual style](https://github.com/wine-mirror/wine/blob/4b6832c74120862389b8a273a68a00efd1fbc288/dlls/uxtheme/draw.c)
- [msstyleEditor, reader of the resources](https://github.com/nptr/msstyleEditor/blob/0d33824d3213bb4fc65c7d5a68f3325825f72222/libmsstyle/VisualStyle.cs)
- [msstyleEditor, format of the file](https://github.com/nptr/msstyleEditor/wiki/.msstyles-Format)
- [libqmsstyles, notes on the resources](https://github.com/Msstyles-Research-Institute/libqmsstyles/blob/e476d373410d8c5fae478e4c1cbe08dd68d73d7b/DOCUMENTATION.md)
- [Wine, reader of the text resources](https://github.com/wine-mirror/wine/blob/4b6832c74120862389b8a273a68a00efd1fbc288/dlls/uxtheme/uxini.c)
