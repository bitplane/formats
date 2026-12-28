---
id: disney-animation-studio-secure-animation
name: "Disney Animation Studio secure animation"
also_known_as: ["SEC", "SSFF animation"]
kinds: ["animation"]
extensions: ["sec", "cfc"]
mime_types: []
platforms: ["DOS"]
developers: ["Walt Disney Computer Software"]
first_released: "<=1990"
date_basis: "sourced limit: the year in the name that the Internet Archive gives a copy of the program with such files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# Disney Animation Studio secure animation

Animations of The Animation Studio, Disney's program for drawn films, in a form that can be shown but not changed. The DOS edition has it next to its normal animations, `.cft`.

## How to recognise it

The file starts with `SSFFANM0`. At offset 12 stands `IBMDASIPV01.000` and a zero byte, and at 28 `LOCK`. Three files were opened, and all have this. They end in `.sec`.

A list of the program's files also gives the ending `.cfc`. No such file was found.

## Versions and variants

At offset 32 stands `EGA ` or `TGA ` for the kind of screen the film is made for. `TGA` probably means Tandy.

## What opens it

| Program | What it does |
|---|---|
| The Animation Studio (DOS, closed) | the program itself |
| FLICK (DOS, closed) | the player that comes with it |

## Documentation

No description was found. The [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CFAST_Disney_Animation_Studio) says that `.sec` is a different format from `.cft`, and describes only `.cft`.

## Samples

- `SACK-EGA.SEC` (37,178 bytes) and `SACK-TDY.SEC` (50,784 bytes) in the file `PT.zip` of [this item](https://archive.org/details/STUDIO_dos). The same film is there as `SACK-BW.CFT` in black and white
- `DONALD.SEC` (428,024 bytes) and `DONALDBW.SEC` (215,686 bytes) in the folder `DEMO` of [this item](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990)

## Original software

- [Disney Animation Studio](https://winworldpc.com/product/disney-animation-studio) at WinWorld
- [The Animation Studio for DOS](https://archive.org/details/STUDIO_dos) at the Internet Archive, with `FLICK.EXE` and `CONVERT.EXE`
- [The Animation Studio for DOS, another copy](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990) at the Internet Archive

The programs were not run for this page.

## Related formats

- [CFAST Disney Animation Studio](../c/cfast-disney-animation-studio.md): the normal animations of the same program, which can be changed

## Technical specification

No description was found. Only the header was worked out, from three samples. Numbers have the low byte first, while `.cft` has the high byte first.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 8 bytes | `SSFFANM0` |
| 8 | 4 bytes | `B625`, `B710` or `B717`. Not known |
| 12 | 16 bytes | `IBMDASIPV01.000`, 0 |
| 28 | 4 bytes | `LOCK` |
| 32 | 4 bytes | `EGA ` or `TGA ` |
| 36 | 4 × u16 | 320, 200, 320, 200: the size of the picture and of the screen |
| 44 | u16 | 16, the number of colours |
| 46 | u16 | number of pictures |

The number of pictures is 21 in both `SACK` files. `SACK-BW.CFT` has 21 as well.

## Open questions and notes

- How the pictures are packed. The film that is there both as `.sec` and as `.cft` is a good start
- What `CONVERT.EXE` turns into what

## Sources

- Date: [The Animation Studio for DOS](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990)
- [ArchiveTeam wiki: CFAST Disney Animation Studio](https://fileformats.archiveteam.org/wiki/CFAST_Disney_Animation_Studio)
