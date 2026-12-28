---
id: cabaret-raw-picture
name: "Cabaret raw picture (ColourPic, SuperPic)"
also_known_as: ["ColourPic raw", "SuperPic raw"]
kinds: ["raster"]
extensions: ["raw"]
mime_types: []
platforms: ["Amiga"]
developers: ["JCL Business Systems"]
first_released: "<=1991"
date_basis: "sourced limit: an advertisement for Cabaret"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# Cabaret raw picture (ColourPic, SuperPic)

Pictures from a video digitizer for the Amiga that JCL Business Systems in Britain sold from 1989, as ColourPic and, with a genlock, as SuperPic. Cabaret (later also Cabaret Gold and Cabaret Plus) is a better program for it that came with the later models. It could save a picture as raw data with 16 bits in a pixel, which other programs could not read.

## How to recognise it

The ending is `.raw`, which many other formats share. No mark is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Cabaret (Amiga, closed) | saves the picture |
| cpraw (Amiga, closed) | converts the picture to a 16-bit [ILBM](../i/ilbm.md), which ADPro can load |

## Documentation

No description of the bytes was found.

- [cpraw](https://aminet.net/package/gfx/conv/cpraw) at Aminet: a converter; the text `cpraw.doc` in the package tells what a raw picture is and how to convert it
- [ColourPic](https://amiga.resource.cx/exp/colourpic), [ColourPic Plus](https://amiga.resource.cx/exp/colourpicplus) and [SuperPic](https://amiga.resource.cx/exp/superpic) at the Amiga Hardware Database: what the devices can do and what came with them, with scans of old advertisements
- [Amiga Computing 40](https://archive.org/details/AmigaComputingIssue040Sep91) (September 1991): an advertisement of JCL, in which owners of a SuperPic or ColourPic can buy Cabaret for £5

## Samples

None of the raw kind. The package of [cpraw](https://aminet.net/package/gfx/conv/cpraw) shows what comes out: `Clerasil_Cabaret.ILBM` and `SureThing_Cabaret.ILBM` as Cabaret saves them (320 x 256), and the same two from the raw data after cpraw and ADPro (320 x 512). The raw files themselves are not in it.

## Original software

- [SuperPic 1.9](https://amiga.resource.cx/install/SuperPic-19.dms), the tool disk of the SuperPic, at the Amiga Hardware Database (disk image)
- [Demo disk of SuperPic and ColourPic](https://amiga.resource.cx/install/Superpic_Colourpic_Demo.dms) at the same place (disk image)
- [cpraw 1.0](https://aminet.net/package/gfx/conv/cpraw) (1994), the converter, at Aminet

The disks were not opened for this page, so it isn't known whether Cabaret is on one of them.

## Related formats

- [ILBM](../i/ilbm.md): the format of the pictures that cpraw writes

## Technical specification

The text of cpraw gives these facts:

- The data isn't packed in any way.
- It is "chunky": all bits of a pixel are together, and not spread over bit planes.
- A pixel has 16 bits (65,536 colours), or as the text puts it, "actually 15 bit + 1".
- The script beside it calls the result of the conversion a picture of 320 x 256.

How the bits are shared between red, green and blue isn't told, and neither is whether the file has a head.

## Open questions and notes

- A raw file is needed, or a copy of Cabaret. The text of cpraw says that "someone" wrote Cabaret, while JCL calls it "our" program in its advertisement of 1991

## Sources

- Date: [Amiga Computing 40](https://archive.org/details/AmigaComputingIssue040Sep91) (September 1991), with an advertisement for Cabaret. cpraw is later: 1993, its text 1994
- Developer, years and names of the devices: [ColourPic](https://amiga.resource.cx/exp/colourpic), [ColourPic Plus](https://amiga.resource.cx/exp/colourpicplus) and [SuperPic](https://amiga.resource.cx/exp/superpic) at the Amiga Hardware Database
