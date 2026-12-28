---
id: ibm-picture-interchange-format-pif
name: "IBM Picture Interchange Format"
also_known_as: ["PIF"]
kinds: ["vector"]
extensions: ["pif"]
mime_types: []
platforms: ["IBM mainframe", "IBM 3270 PC", "OS/2"]
developers: ["IBM"]
first_released: "<=1987"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# IBM Picture Interchange Format

IBM's format for moving line drawings between mainframes and personal computers. It uses the drawing orders of [GDF](../i/ibm-gddm-gdf.md) and adds control information, letters and line types.

## How to recognise it

No sign for recognising it is known. The file begins with a File Descriptor, whose layout is in a manual that wasn't found. The Windows PIF files with settings for DOS programs have the same ending and no relation to it.

## Versions and variants

The manual calls a smaller set of orders "Base PIF". GDDM can read all files of this kind. To get one, it advises to leave out bitmaps, areas with holes, loaded sets of patterns and markers, and special ways of mixing colours.

## What opens it

| Program | What it does |
|---|---|
| GDDM | converts between PIF and its own pictures on a mainframe |
| OS/2 (PICICHG) | converts PIF to OS/2 metafiles |
| PMPIC.PAS | a rewritten part of OS/2, with public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDDM Base Programming Reference, volume 2](https://archive.org/details/bitsavers_ibm370GDDMogrammingReferenceVolume2Sep1988_22701269), SC33-0332-1, September 1988, IBM: the order of the parts, and how PIF differs from GDF.
- [PMPIC.PAS](https://github.com/gladir/OS2-0/blob/fbfed76206763f1005cd8845d1b8aea08739235f/DLL/PMPIC.PAS): a reader in Pascal, from a project that rewrites OS/2. It was written with the help of Claude (`CLAUDE.md`, and most commits are marked so), which makes it weak evidence.
- [Presentation Manager Reference, volume 2](https://archive.org/details/bitsavers_ibmpcos2OSdowsPresentationManagerReferenceVolume21_24059983), 1987: names PICICHG, the program that turns a metafile into an interchange file

## Samples

None recorded yet.

## Original software

- [OS/2 Extended Edition 1.30](https://archive.org/details/OS2EE130), 1990, images of 19 diskettes
- [OS/2 Extended Edition 1.32, German](https://archive.org/details/IBM-OS2-1.32-German), 1992; volume 1 of its manual describes the programs PICICHG, PICPRINT and PICSHOW
- [OS/2 1.x at WinWorld](https://winworldpc.com/product/os-2-1x/13), further versions

None of them was opened for this page.

## Related formats

- [IBM GDDM Graphics Data Format](../i/ibm-gddm-gdf.md) has the codes of the orders.
- [Presentation Manager Metafile](../p/presentation-manager-metafile.md), to which OS/2 converts PIF.
- [PIF (Portable Image Format)](../p/pif-portable-image-format.md) is a different format with the same letters.

## Technical specification

The parts come in this order:

1. File Descriptor.
2. Table that gives numbers to character sets.
3. Table that gives numbers to line types.
4. Start of the picture: kind of coordinates, edge of the picture, colour of the page, standard values.
5. Segments: start, properties, drawing orders, end.
6. Definitions of character sets.
7. Definitions of line types.

Comments may stand anywhere except inside the definitions. The drawing orders are those of GDF with whole numbers, with these differences on the personal computer: only `6000` ends an area, as `6800` would start one, and 11, 41, 53, 71, 72 and 73 have no effect.

On a personal computer PIF is a normal DOS file. On a mainframe it is kept in records, usually of 400 bytes, and an order can go on in the next record. IBM's programs ADMUPCT and ADMUPCV convert between PIF and GDF there.

## Open questions and notes

- The layout of the File Descriptor is in "3270 Personal Computer/G or /GX: Reference Information for Picture Interchange Format". This manual was looked for on bitsavers.org and not found.
- PMPIC.PAS treats fewer codes as short orders (08 to 0F and 38 to 3F) than IBM's manual does.

## Sources

- Date, as a limit: the date of the [Presentation Manager Reference, volume 2](https://archive.org/details/bitsavers_ibmpcos2OSdowsPresentationManagerReferenceVolume21_24059983)
- [GDDM Base Programming Reference, volume 2](https://archive.org/details/bitsavers_ibm370GDDMogrammingReferenceVolume2Sep1988_22701269)
- [PMPIC.PAS](https://github.com/gladir/OS2-0/blob/fbfed76206763f1005cd8845d1b8aea08739235f/DLL/PMPIC.PAS)
