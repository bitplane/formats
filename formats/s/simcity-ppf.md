---
id: simcity-ppf
name: "SimCity screen (PPF)"
also_known_as: ["PPF"]
kinds: ["raster"]
extensions: ["ppf"]
mime_types: []
platforms: ["DOS"]
developers: ["Maxis"]
first_released: "1989"
date_basis: "sourced: files of the game dated August 1989, in a list of its files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["MIME type", "second reader"]
---

# SimCity screen (PPF)

Whole screens of the first SimCity for DOS: the title picture and the menu of the scenarios. There is one file for each kind of graphics card.

## How to recognise it

There is no mark. The names help: `NTRO.PPF` at the end is a title and `SCEN.PPF` a menu, after the name of the screen, for example `CEGANTRO.PPF`. The terrain editor has names ending in `TE.PPF`.

## Versions and variants

| Name | Pixels | Colours |
|---|---|---|
| `CEGA` | 640 x 350 | 16, in 4 bit planes |
| `SEGA` | 320 x 200 | 16, in 4 bit planes |
| `TDY` | 320 x 200 | 16, two pixels in a byte |
| `MCGA` | 320 x 199 or 200 | 256, one byte each |
| `MONO` | 640 x 336 to 348 | 2 |
| `CGA` | 640 x 175 or 200 | 2 |

## What opens it

| Program | What it does |
|---|---|
| [chengshi_cht](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/README_en.md) | a new version of the game in Chinese and English that reads the old files. Its author compared the result with the old game in DOSBox, pixel by pixel. The source can be read, but its own licence says that it is not open source |

This comes from the tool's own documentation. No files have been opened to test it.

## Documentation

In Chinese, from the same project, 2026:

- [The PPF file](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/06-ppf-screen.md)
- [The packing](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/02-dos-lzss.md)
- Reader in Go: [ppf.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/ppf.go)

## Samples

- [SimCity, 1989](https://archive.org/details/msdos_SimCity_1989): `.PPF` files in `SimCity/CEGA`, `SimCity/MCGA` and `SimCity/MONO` inside `SimCity_1989.zip`; those for Tandy and CGA in `SimCity` itself and in `SimCity/floppy`
- [SimCity Classic, 1994](https://archive.org/details/msdos_SimCity_Classic_1994): the same folders under `SimCityC` inside `SimCity_Classic_1994.zip`

## Original software

- [SimCity, 1989](https://archive.org/details/msdos_SimCity_1989), DOS
- [SimCity 1.07](https://archive.org/details/simcity_1.07_3.5), April 1990, an image of the floppy disk
- [SimCity Classic](https://archive.org/details/msdos_SimCity_Classic_1994), 1994, DOS

None of them was opened for this page.

## Related formats

- [SimCity graphics (PGF)](../s/simcity-pgf.md): the other pictures of the game; it also has the palette for the MCGA screens

## Technical specification

From the documents of chengshi_cht. The file is packed with the LZSS of the [SimCity graphics (PGF)](../s/simcity-pgf.md), from the first byte on. Unpacked there is no head: the first byte is already picture.

| Screen | Bytes in a row |
|---|---|
| `CEGA` | 320: four planes of 80 bytes |
| `SEGA` | 160: four planes of 40 bytes |
| `TDY` | 160 |
| `MCGA` | 320 |
| `MONO`, `CGA` | 80 |

The height is the length divided by the bytes in a row. The planes of a row stand one after another, the highest first: brightness, red, green, blue. The colours are the 16 usual ones of EGA. The MCGA screens take their palette from the `.PGF` file of the same set. Of `MONO` and `CGA`, each bit is black or white.

## Open questions and notes

- The length alone cannot tell `MONO` from `CGA`, or `SEGA` from `TDY`. The name of the file is needed.
- One table in the Chinese document still gives CGA as 320 pixels wide with 4 colours; its text corrects this to 640 pixels and 2 colours.

## Sources

- Date: [list of the files of SimCity](https://github.com/darkstar/tdc-database/blob/f4f539a3c75ac2dbef728987be29d4c1ae8ad20e/1989/15061.0%20-%20SimCity.yaml) in the database of The Total DOS Collection: `CEGANTRO.PPF`, 20 August 1989
- [The new version, readme](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/README_en.md)
- [The PPF file](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/06-ppf-screen.md)
- [The packing](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/02-dos-lzss.md)
- [ppf.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/ppf.go)
