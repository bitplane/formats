---
id: simcity-pgf
name: "SimCity graphics (PGF)"
also_known_as: ["PGF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pgf"]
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

# SimCity graphics (PGF)

The pictures of the first SimCity for DOS, 1989. One file has everything for one kind of screen: the 960 squares of the city map, the tool bars, and the moving things such as the train, the aeroplane and the monster. The add-on discs with other styles, such as Ancient Asia or Moon Colony, bring further files of the same kind.

## How to recognise it

- The files of the add-on styles begin with a frame of DOS line characters around a title such as `Ancient Asia for MCGA`, and then the byte `1A`. So the DOS command TYPE shows only the title
- The files of the game itself have no mark and are packed from the first byte on. Their names end in `DAT.PGF`, for example `CEGADAT.PGF`

## Versions and variants

The kind of screen is in the name of the file and, for a style, in a letter after the title:

| Name | Letter | Screen | Map square | Pixels |
|---|---|---|---|---|
| `CEGA` | `E` | EGA 640 x 350, 16 colours | 16 x 16 | 4 bit planes |
| `SEGA` | `e` | EGA 320 x 200, 16 colours | 8 x 8 | 4 bit planes |
| `MCGA` | `2` | 320 x 200, 256 colours | 8 x 8 | one byte each |
| `TDY` | `T` | Tandy, 16 colours | 8 x 8 | two in a byte, high half first |
| `MONO` | `V` | 640 wide, 2 colours | 16 x 16 | 1 bit |
| `CGA` | `C` | CGA 640 x 200, 2 colours | 16 x 8 | 1 bit |

SimCity Classic also has files whose names end in `TBAR.PGF`, by name tool bars. They are not described. `CEGATED.PGF` and others with `TED` belong to the terrain editor.

## What opens it

| Program | What it does |
|---|---|
| [chengshi_cht](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/README_en.md) | a new version of the game in Chinese and English that reads the old files of all six screens. Its tool [simtool](https://github.com/wicanr2/chengshi_cht/tree/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/cmd/simtool) turns the pictures into PNG. The source can be read, but its own licence says that it is not open source |

This comes from the tool's own source and documentation. No files have been opened to test it.

## Documentation

All in Chinese, from the same project, 2026:

- [The PGF file](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/03-pgf-graphics.md)
- [The packing](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/02-dos-lzss.md), shared by five kinds of files of the game
- Readers in Go: [pgf.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/pgf.go) for the styles, [pgfbase.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/pgfbase.go) for the files of the game itself

## Samples

- [SimCity, 1989](https://archive.org/details/msdos_SimCity_1989): `.PGF` files in `SimCity/CEGA`, `SimCity/MCGA` and `SimCity/MONO` inside `SimCity_1989.zip`; those for Tandy and CGA in `SimCity` itself and in `SimCity/floppy`
- [SimCity Classic, 1994](https://archive.org/details/msdos_SimCity_Classic_1994): the same folders under `SimCityC` inside `SimCity_Classic_1994.zip`

## Original software

- [SimCity, 1989](https://archive.org/details/msdos_SimCity_1989), DOS
- [SimCity 1.07](https://archive.org/details/simcity_1.07_3.5), April 1990, an image of the floppy disk
- [SimCity for Hercules screens](https://archive.org/details/sim-city_202412), DOS
- [SimCity Classic](https://archive.org/details/msdos_SimCity_Classic_1994), 1994, DOS
- [SimCity demo](https://archive.org/details/SimcityDemo), 1989, DOS
- [Graphics Set 2: Future Cities](https://archive.org/details/001188-SimcityGraphicsSet2FutureCities), 1991: Future USA, Future Europe and Moon Colony
- [SimCity Classic Graphics](https://archive.org/details/000624-SimcityClassicGraphics), 1993: both sets of styles

None of them was opened for this page.

## Related formats

- [SimCity screen (PPF)](../s/simcity-ppf.md): whole screens of the same game, packed in the same way
- [SimCity 2000 sprites](../s/simcity-2000-sprites.md): pictures of the next game
- [The Time Warp of Dr. Brain PGF pictures](../d/dr-brain-pgf.md): another format with this ending

## Technical specification

From the documents and the source of chengshi_cht. Numbers have the low byte first.

Before the packed part a style has: the title and the byte `1A`; the name of the style, ended by a zero byte; the letter of the screen; and three file names, each ended by a zero byte: messages, sounds, and the file for black and white screens.

The packing is LZSS with a window of 4096 bytes. The window is filled with spaces (`20`), and writing starts at place 4078. One byte rules the next eight items, lowest bit first. 1 means a plain byte. 0 means a copy, in two bytes b1 and b2: the place is b1 plus 256 times the high half of b2, the length is the low half of b2 plus 3.

A style, unpacked:

| Size | Meaning |
|---|---|
| 2 | number of groups of pictures: 17 for MCGA, 24 for the others |
| 1 | bits per pixel: 8, 4 or 1 |
| 2 | number of the style |
| varies | palette: 256, 16 or 2 colours of 3 bytes, red, green, blue |
| varies | the groups |

Each group has 12 bytes: width, height, number of pictures and flags (2 bytes each) and the length of the data (4 bytes). With flag `0001` each picture begins with its own width and height, 2 bytes each. Flag `0100` means that there is only one bit plane; in the files with 16 colours such a group is the mask of the group before it.

The first group has the 960 map squares. After the groups come 960 tiny squares for the small map, and in the MCGA and MONO files the letters for the screen.

Pictures are stored row by row. With bit planes, each row has the four planes one after another, the highest first, and each is filled up to whole bytes.

The files of the game itself have no such head. Only the one for MCGA has a palette, 768 bytes with values from 0 to 63. Then come the 960 map squares, a part with the small map and in some files letters, and groups with a head of 3 bytes: number of planes (1) and length (2).

## Open questions and notes

- The 16 colours in the files of the styles are written as 0, 80, 160 and 240. On the screen the game shows the usual EGA colours, by the documents.
- The purpose of one group (twelve half-filled squares) is not known.
- The author of the project worked with version 1.10 and, for Tandy and CGA, with version 1.03 and the add-on discs.

## Sources

- Date: [list of the files of SimCity](https://github.com/darkstar/tdc-database/blob/f4f539a3c75ac2dbef728987be29d4c1ae8ad20e/1989/15061.0%20-%20SimCity.yaml) in the database of The Total DOS Collection: `CEGADAT.PGF`, 13 August 1989
- [The new version, readme](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/README_en.md)
- [The PGF file](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/03-pgf-graphics.md)
- [The packing](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/docs/formats/02-dos-lzss.md)
- [pgf.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/pgf.go)
- [pgfbase.go](https://github.com/wicanr2/chengshi_cht/blob/fd81d586ed0bccb63526d3d00e2e13af8b5fe938/internal/assets/pgfbase.go)
