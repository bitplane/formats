---
id: symbian-mif-icons
name: "Symbian MIF icons"
also_known_as: ["Multi-Icon File", "MIF"]
kinds: ["icon or cursor"]
extensions: ["mif"]
mime_types: []
platforms: ["Symbian"]
developers: ["Nokia"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright years 2002-2006 in Nokia's header file for the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["symbianMachineReadableeGraphic"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Symbian MIF icons

A file with many icons for Symbian S60 phones. Themes and programs use it. Nokia's program `mifconv` makes the files from drawings and pictures, and its source code is public.

## How to recognise it

Files start with `B##4` (`42 23 23 34`). The next number, 4 bytes long, is the version, 1 to 3. Each icon inside starts with `C##4`.

## Versions and variants

| Version | What changed |
|---|---|
| 1 | the first one; the table has one entry for each icon |
| 2 | two entries for each icon, one for the picture and one for its mask. The table also covers icons that are in an [MBM](../e/epoc-mbm.md) file beside it |
| 3 | the table is taken out and kept in a program library of the phone; the head names this library |

The first two are described in the source of `mifconv`, the third in that of the tool `MifToCdlIndex`.

## What opens it

| Program | What it does |
|---|---|
| [AknIconLoader](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/src/AknIconLoader.cpp) (Nokia, open source, for the phone itself) | reads versions 1 to 3 and takes out each icon |
| [NvgConvSymbian](https://github.com/zaiood999/NvgConvSymbian) (open source, for Symbian phones) | changes the SVGB and NVG drawings in `.mif` files to SVG |
| svgb2svg (open source, Qt) | depth unclear: turns SVGB drawings into SVG; whether it takes a whole .mif file was not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mifconv: `mifconv_mifconverter.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/src/mifconv_mifconverter.cpp), Nokia: the source that writes the files, under the Eclipse Public License
- [AknIcon: `AknIconLoader.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/src/AknIconLoader.cpp), Nokia: the source that reads them
- [MifToCdlIndex: `MifHandler.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/MifToCdlIndex/MifHandler.cpp), Nokia: changes version 2 to version 3
- [miftool](https://github.com/bodqhrohro/miftool): notes on the layout, worked out from one file

## Samples

The miftool notes name a theme that has such a file.

## Original software

`mifconv`, from Nokia's development kits for the phones, makes the files.

- [Source code of mifconv](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt), version 3.3.0 of 10 August 2010, Nokia, and a [copy that builds on Linux](https://github.com/Phorepoc/toolchain)
- [S60 3rd Edition SDK](https://archive.org/details/S603rdSDKV1.0), Nokia, 2006, for Windows. The 2nd Edition kit of 2004 is [there too](https://archive.org/details/s60_sdk_v22_cw_26)
- [S60 5th Edition SDK](https://archive.org/details/s-60-5th-sdk-asp-emu-win), with an emulator of the phone

None of them was opened for this page. Their lists of files show only packed files, so whether each kit has `mifconv` is not known here.

## Related formats

- [SVGB](../s/svgb.md): the icons inside
- [Symbian NVG](../s/symbian-nvg.md): the later kind of icon

## Technical specification

From the source of `mifconv`. All numbers have 4 bytes. The program writes them as the computer stores them, so with the low byte first on a PC.

**Head** of version 2:

| Offset | Meaning |
|---|---|
| 0 | 0x34232342, the letters `B##4` |
| 4 | version, 2 |
| 8 | place of the table, 16 |
| 12 | number of entries in the table, twice the number of icons |

**Table.** An entry has two numbers, the place in the file and the length with the icon's head. Each icon has two entries. For a drawing both are the same, as the mask is in the drawing. If the icon was a BMP picture, it is in the MBM file instead. Then the length is 0, and the first number is 0 or negative: the picture's number in the MBM file with a minus sign.

**Icon.** A head of 32 bytes, then the data:

| Offset | Meaning |
|---|---|
| 0 | 0x34232343, the letters `C##4` |
| 4 | version, 1 |
| 8 | place of the data after the start of this head, 32 |
| 12 | length of the data |
| 16 | kind of the data: 0 BMP, 1 SVG, 2 NVG, 3 NGA |
| 20 | colour mode of the picture |
| 24 | 1 if the icon moves |
| 28 | colour mode of the mask |

The data is an SVGB, SVG or NVG file. `mifconv` writes kind 1 for all that don't start with `nvg`.

**Version 3** has a fifth number in the head, the number of the library with the table. The icons follow at once, at 20.

## Open questions and notes

- What the colour modes stand for was not looked up. `mifconv` takes them from its list of display modes.
- No file was opened to test the layout.

## Sources

- Date: [`mifconvdefs.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uiresources_plat/mifconv_definitions_api/inc/mifconvdefs.h), also for the kinds of data
- <https://sourceforge.net/projects/svgb2svg/>
- <https://github.com/bodqhrohro/miftool>
- [mifconv: `mifconv_mifconverter.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/src/mifconv_mifconverter.cpp) and [release notes](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt)
- [`AknIconLoader.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/src/AknIconLoader.cpp), [`MifHandler.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/MifToCdlIndex/MifHandler.cpp) and [`MifHandler.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/uigraphics/AknIcon/MifToCdlIndex/MifHandler.h)
- <https://github.com/zaiood999/NvgConvSymbian>
