---
id: deskmate-clip-art
name: "DeskMate clip art"
also_known_as: ["DeskMate clipart"]
kinds: ["vector"]
extensions: ["clp"]
mime_types: []
platforms: ["DOS"]
developers: ["Tandy"]
first_released: ""
date_basis: "no source"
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

# DeskMate clip art

Clip art of Tandy's DeskMate, a set of office programs with a graphical screen for DOS. Clipart, a program by Tandy, makes these files out of drawings from DeskMate's Draw.

## How to recognise it

By TrID's list, from 28 files, a file starts with `10 43 4C 50`: a control byte, then `CLP`. Drawings of Draw start in the same way, with `14` and `FIG`.

The clipboard of Windows also uses the ending `.clp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DeskMate (DOS, closed) | its accessory Clipart, `Clipart.pdm` |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dm-clp.trid.xml), from 28 files
- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html), which describes the package below

## Samples

- [`hdemudeskmate/tandy/FRAMES.CLP`](https://archive.org/download/hdemudeskmate/hdemudeskmate.zip/hdemudeskmate%2Ftandy%2FFRAMES.CLP) (398 bytes)
- [`hdemudeskmate/tandy/NOTES.CLP`](https://archive.org/download/hdemudeskmate/hdemudeskmate.zip/hdemudeskmate%2Ftandy%2FNOTES.CLP) (446 bytes)
- [`hdemudeskmate/tandy/STARS.CLP`](https://archive.org/download/hdemudeskmate/hdemudeskmate.zip/hdemudeskmate%2Ftandy%2FSTARS.CLP) (846 bytes)
- [`hdemudeskmate/tandy/BUG.CLP`](https://archive.org/download/hdemudeskmate/hdemudeskmate.zip/hdemudeskmate%2Ftandy%2FBUG.CLP) (1,006 bytes)
- [`hdemudeskmate/tandy/WRITE.CLP`](https://archive.org/download/hdemudeskmate/hdemudeskmate.zip/hdemudeskmate%2Ftandy%2FWRITE.CLP) (1,096 bytes)
- [`CFRAME.CLP`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clp/CFRAME.CLP) (465 bytes)
- [`COLORDSK.CLP`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clp/COLORDSK.CLP) (581 bytes)
- [`DISKS.CLP`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/c/clp/DISKS.CLP) (581 bytes)

## Original software

- [dmclip.zip](http://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/dmclip.zip) in Tvdog's archive: Clipart, the program from Tandy that turns `.fig` drawings into `.clp`
- [DeskMate 3.05](https://archive.org/details/DOS-GUI-DOS-Tandy-DeskMate-v3.05-1990) (1990)
- [DeskMate for the Tandy 1000](https://archive.org/details/hdemudeskmate), with 12 clip art files

## Related formats

- [DeskMate Draw](../d/deskmate-draw.md): the drawings from which the clip art is made
- [DeskMate Paint](../d/deskmate-paint.md): pixel pictures of older versions

## Technical specification

The layout isn't known beyond the first bytes.

## Open questions and notes

- The clip art in `colorclp.zip`, in the same archive, is described as files for Draw, so these are drawings and not `.clp` files.

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dm-clp.trid.xml)
- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html)
