---
id: painter-frisket
name: "Fractal Design Painter frisket and other libraries"
also_known_as: ["FRS", "WEV", "LIT", "GRD", "SSK", "Selection Library", "Weave Library", "Lighting Library", "Gradation Library", "Script Library", "Floater Library", "Pattern Library"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["frs", "wev", "lit", "grd", "ssk", "brs", "blk", "ifc", "por", "ptl"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: "<=1992"
date_basis: "sourced limit: Painter 1.2 for Windows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# Fractal Design Painter frisket and other libraries

Libraries of Fractal Design Painter, a paint program that copies chalk, oil and water colour. A frisket is a mask, as the painter's paper stencil is: it keeps paint off a part of the picture. Later versions call the file a Selection Library. Several more kinds of library are built in the same way.

## How to recognise it

All start with `00 00 01 00 00` (hexadecimal), as Mac resource files often do. By TrID's list, five of them have a mark at 82.

| Ending | What it holds | Mark at 82 | Files that TrID saw |
|---|---|---|---|
| `.frs` | friskets | `FSPFFS` | 2 |
| `.wev` | weavings | `FSWZFSX3`, 01, 00 | 4 |
| `.lit` | lightings | `FSLZFSX3` | 4 |
| `.grd` | gradations | `FSGZFSX3` | 4 |
| `.ssk` | recorded sessions | `FSSEFS` | 11 |

## Versions and variants

These are the file kinds that Fractal Design lists for Painter 5. The creator on the Mac is always `FSX3`.

| Name | Windows ending | Mac type | Needs CopyRSR |
|---|---|---|---|
| Paper Library, see [paper grain](../p/painter-paper-grain.md) | `.pap` | `FSPP` | yes |
| Selection Library | `.frs` | `FSPF` | yes |
| Brush Library | `.brs` | `FSPB` | yes |
| Brush Look Library | `.blk` | `FSBL` | yes |
| Gradation Library | `.grd` | `FSGZ` | yes |
| Weave Library | `.wev` | `FSWZ` | yes |
| Lighting Library | `.lit` | `FSLZ` | yes |
| Interface Set | `.ifc` | `FSIZ` | yes |
| Floater Library | `.por` | `PICD` | no |
| Script Library | `.ssk` | `P4SD` | no |
| Script Data File | `.ssd` | `P4SD` | no |
| Pattern Library | `.ptl` | `PATL` | no |
| Nozzle Library | `.nzl` | `NOZL` | no |
| Framestack | `.frm` | `FSFS` | no |
| Palettes File | `.pal` | `PALF` | the sheet lists "Custom Palettes", probably these |
| [Color Set](../p/painter-color-set.md) | `.pcs` or `.txt` | `TEXT` | no |

The kinds marked "yes" have to be "flattened" with the Mac program CopyRSR before the other system can use them. Pattern images and nozzle images are ordinary [RIFF pictures](../p/painter-riff.md).

Painter 2.0 and later can record a session. Painter 3 can also write it out as text and read it back; the makers described that text.

## What opens it

| Program | What it does |
|---|---|
| Fractal Design Painter (Windows and Mac, closed) | the program itself |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c) | has a reader for Mac resource files that can write out each part, and shows those of the kind `PICT` |

This comes from the programs' documents and source. It was not tried.

## Documentation

- "Exchanging files between Macintosh and Windows", a sheet by Fractal Design, is `DOCUMENT/EXCHANGE.PDF` on the disc of [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997): endings, Mac types and what has to be converted
- "Painter Script Text File Syntax" by Mark Zimmer of Fractal Design: `REFERENZ/TECHNOTE.PDF` on the disc of [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995) and `DOCUMENT/TECHNOTE.PDF` on that of [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997). It describes sessions as text, with every command

No description of the libraries themselves was found. TrID's definitions:

- [frisket](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frs-fdp.trid.xml)
- [weaving](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wev-fdp.trid.xml)
- [lighting](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lit-fdp.trid.xml)
- [gradation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/grd-fdp.trid.xml)
- [session](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssk-fdp.trid.xml)
- [WinWorld](https://winworldpc.com/product/fractal-design-painter): what the program is

## Samples

- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1) (1994, Windows and Mac), folder [`GOODIES`](https://archive.org/download/fractaldesignpainter3extrascd_pa31d1/Fractal%20Design%20Painter%203%20Extras%20CD%20WIN-MAC%20%28PA-3.1-CD1%29%28Fractal%20Design%20Corporation%29%281994%29.iso/): 6 `.frs` in `SELECTNS`, 3 `.blk` in `BRUSHLKS/WIN`, 18 `.ifc` in `INTRFCES/WIN`; also 5 `.por` and 4 `.frm`
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995), folder `GOODIES`: 7 `.frs` in `PATHS`, 10 `.nzl` in `NOZZLES`, 17 `.ptl` in `PATTERNS`
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), folder `STUFF`: 7 `.frs` in `SELECT`, 4 `.wev` in `WEAVES`, 8 `.grd` in `GRADS`, 2 `.lit` in `LIGHTING`, 10 `.brs` in `BRUSHES`, 3 `.nzl`, 13 `.ptl`, 4 `.ssd` in `SCRIPTS`

## Original software

- [Fractal Design Painter 1.2](https://winworldpc.com/product/fractal-design-painter) (1992), Windows, at WinWorld
- [Painter 3](https://archive.org/details/fdp-2.0) (1994), Windows, an image of the installer
- [Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995), Windows and Mac
- [Painter 5](https://archive.org/details/fractaldesignpainter5_pa50cd1) (1997), Windows and Mac, with its manual as a PDF
- [Painter 6](https://archive.org/details/painter-6) and later versions, by MetaCreations and then Corel

None of them was opened for this page. Which version brought which library isn't known.

## Related formats

- [Painter RIFF](../p/painter-riff.md): the pictures of the program
- [Painter paper grain](../p/painter-paper-grain.md): its paper textures
- [Painter color set](../p/painter-color-set.md): its palettes, which are text

## Technical specification

Most of these libraries are Mac resource files. These from the Painter 3 Extras CD agree with that layout:

| File | Parts inside |
|---|---|
| `TALKBOXS.FRS` | 11 of the kind `FSKT` and 11 of the kind `FSPI` |
| `JOHNS.BLK` | 6 each of `BLKS`, `PICT` and `BSDP` |
| `POLKADOT.IFC` | one `P3IN` and 2 `P3BP` |

What the parts hold is known only for `PICT`.

By TrID's list: in the frisket library a text of 16 letters, `Painter Friskets`, stands at 49, with its length in the byte before. After it come `i`, 02 00 00 00 and `FSPFFS`. The session has the text `PAINTER BRUSHES`, and the weaving `WEAVING LIBRARY`.

The files that TrID saw also have the words `CIRCLE`, `STAR` and `ANGLE`, which look like names of friskets, and `FSKT`. The rest isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Names, endings and Mac types: `EXCHANGE.PDF` on the [Painter 5 disc](https://archive.org/details/fractaldesignpainter5_pa50cd1)
- Sessions as text: `TECHNOTE.PDF` on the [Painter 4 disc](https://archive.org/details/fractaldesignpainter4_pa40cd2)
- [Painter 3 Extras CD](https://archive.org/details/fractaldesignpainter3extrascd_pa31d1)
- [deark, `modules/macrsrc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/macrsrc.c)
- Date: [WinWorld](https://winworldpc.com/product/fractal-design-painter), which dates version 1.2 to 1992
- [frisket](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frs-fdp.trid.xml)
- [weaving](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wev-fdp.trid.xml)
- [lighting](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lit-fdp.trid.xml)
- [gradation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/grd-fdp.trid.xml)
- [session](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssk-fdp.trid.xml)
