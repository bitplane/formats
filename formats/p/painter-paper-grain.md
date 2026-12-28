---
id: painter-paper-grain
name: "Painter paper grain"
also_known_as: ["Paper Library"]
kinds: ["texture"]
extensions: ["pap"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: "<=1994"
date_basis: "sourced limit: files on the Painter 3 Extras CD; 1994-09"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fractalDesignPainterPaperGrain"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Painter paper grain

A library of paper textures for Fractal Design Painter. Each texture is a grey tile. Fractal Design calls the file a Paper Library.

## How to recognise it

Begins `00 00 01 00 00` and has `00 00` then `FSPPFS` at offset 80. `FSPG` appears further in. From TrID, whose definition was made from 13 files. The start is that of a [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file).

On the Mac the file type is `FSPP` and the creator is `FSX3`.

## Versions and variants

The Mac version keeps the library in the resource fork, the Windows version in an ordinary file. To move a library from one system to the other it has to be "flattened" with the Mac program CopyRSR, which is in the Free Stuff folder of the Painter disc.

## What opens it

| Program | What it does |
|---|---|
| Fractal Design Painter (Windows and Mac, closed) | the program itself |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c) | has a reader for Mac resource files that can write out each part, but doesn't know the kind `FSPG` |

This comes from the programs' documents and source.

## Documentation

- "Exchanging files between Macintosh and Windows", a sheet by Fractal Design, is `DOCUMENT/EXCHANGE.PDF` on the disc of [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997). It names the endings and the Mac file types, not the layout

## Samples

- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) (1994, Windows and Mac): 9 libraries in [`GOODIES/TEXTURES/WIN`](https://archive.org/download/fractaldesignpainter3extrascd_pa31d1/Fractal%20Design%20Painter%203%20Extras%20CD%20WIN-MAC%20%28PA-3.1-CD1%29%28Fractal%20Design%20Corporation%29%281994%29.iso/), 300 kB to 2 MB
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995): 7 libraries in `GOODIES/PAPERS`
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997): 22 libraries in `STUFF/PAPERS`

## Original software

- [Fractal Design Painter 1.2](https://winworldpc.com/product/fractal-design-painter) (1992), Windows, at WinWorld
- [Painter 3](https://archive.org/details/fdp-2.0) (1994), Windows, an image of the installer
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995), Windows and Mac
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), Windows and Mac, with its manual as a PDF
- [Painter 6](https://archive.org/details/painter-6) and later versions, by MetaCreations and then Corel

None of them was opened for this page.

## Related formats

- [Painter RIFF](../p/painter-riff.md): the same program's picture format
- [Painter frisket and other libraries](../p/painter-frisket.md): libraries built in the same way

## Technical specification

The outer layout is that of a Mac resource file: four numbers of 4 bytes with the high byte first, for the start of the data (256), the start of the map, and the length of each. `COOLSAMP.PAP` from the Painter 3 Extras CD agrees with it. It holds 5 parts of the kind `FSPG`, one for each paper, and 5 of the kind `FSPI`.

How the tile is stored inside an `FSPG` part isn't known.

## Open questions and notes

- the tiles are pictures, though used as texture
- Painter was first published in 1991 ([Wikipedia](https://en.wikipedia.org/wiki/Corel_Painter)); no source dates the paper file itself.

## Sources

- Date: the files on the [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) are dated from 26 September 1994
- Names, Mac types and CopyRSR: `EXCHANGE.PDF` on the [Painter 5 disc](https://archive.org/details/fractaldesignpainter5_pa50cd1)
- [deark, `modules/macrsrc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Design Painter Paper grain)
- <https://archive.org/details/fdp-2.0>
