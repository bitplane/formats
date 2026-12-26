---
id: painter-frisket
name: "Fractal Design Painter frisket and other libraries"
also_known_as: ["FRS", "WEV", "LIT", "GRD", "SSK"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["frs", "wev", "lit", "grd", "ssk"]
mime_types: []
platforms: ["Windows"]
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
needs: ["samples", "reverse engineering"]
---

# Fractal Design Painter frisket and other libraries

Libraries of Fractal Design Painter, a paint program that copies chalk, oil and water colour. A frisket is a mask, as the painter's paper stencil is: it keeps paint off a part of the picture. Four more kinds of file have the same start.

## How to recognise it

All five start with 00 00 01 00 00 (hexadecimal) and have a mark at 82, by TrID's list.

| Ending | What it holds | Mark at 82 | Files that TrID saw |
|---|---|---|---|
| `.frs` | friskets | `FSPFFS` | 2 |
| `.wev` | weavings | `FSWZFSX3`, 01, 00 | 4 |
| `.lit` | lightings | `FSLZFSX3` | 4 |
| `.grd` | gradations | `FSGZFSX3` | 4 |
| `.ssk` | recorded sessions | `FSSEFS` | 11 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fractal Design Painter (Windows, closed) | the program itself |

## Documentation

No description was found. TrID's definitions:

- [frisket](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frs-fdp.trid.xml)
- [weaving](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wev-fdp.trid.xml)
- [lighting](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lit-fdp.trid.xml)
- [gradation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/grd-fdp.trid.xml)
- [session](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssk-fdp.trid.xml)
- [WinWorld](https://winworldpc.com/product/fractal-design-painter): what the program is

## Samples

None recorded yet.

## Original software

- [Fractal Design Painter 1.2](https://winworldpc.com/product/fractal-design-painter) (1992) at WinWorld
- [Fractal Design Painter 4](https://archive.org/details/fractaldesignpainter4_pa40cd2) (1995) at the Internet Archive

They were not opened for this page. Which version brought which library isn't known.

## Related formats

- [Painter RIFF](../p/painter-riff.md): the pictures of the program
- [Painter paper grain](../p/painter-paper-grain.md): its paper textures

## Technical specification

In the frisket library a text of 16 letters, `Painter Friskets`, stands at 49, with its length in the byte before. After it come `i`, 02 00 00 00 and `FSPFFS`. The session has the text `PAINTER BRUSHES`, and the weaving `WEAVING LIBRARY`.

The files that TrID saw also have the words `CIRCLE`, `STAR` and `ANGLE`, which look like names of friskets, and `FSKT`. The rest isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/fractal-design-painter), which dates version 1.2 to 1992
- [frisket](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frs-fdp.trid.xml)
- [weaving](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wev-fdp.trid.xml)
- [lighting](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lit-fdp.trid.xml)
- [gradation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/grd-fdp.trid.xml)
- [session](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/ssk-fdp.trid.xml)
