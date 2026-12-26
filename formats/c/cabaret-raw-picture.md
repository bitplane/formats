---
id: cabaret-raw-picture
name: "Cabaret raw picture (ColourPic, SuperPic)"
also_known_as: ["ColourPic raw", "SuperPic raw"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1994"
date_basis: "sourced limit: the converter cpraw"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["developer", "extension", "samples", "original software", "specification", "reverse engineering"]
---

# Cabaret raw picture (ColourPic, SuperPic)

Pictures from a video digitizer for the Amiga that was sold as ColourPic and as SuperPic. Cabaret is the program that came with it. It could save a picture with 16 bits in a pixel, which other programs could not read.

## How to recognise it

No mark or ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| cpraw (Amiga, closed) | converts the picture for ADPro and ImageFX |

## Documentation

No description was found.

- [cpraw](https://aminet.net/package/gfx/conv/cpraw) at Aminet: a converter with a text about it, and the list of its files

## Samples

None. The package of cpraw has two pictures in the form that Cabaret shows (`Clerasil_Cabaret.ILBM`, `SureThing_Cabaret.ILBM`) and the same two after the conversion, but not the 16-bit files.

## Original software

None was found. The converter [cpraw](https://aminet.net/package/gfx/conv/cpraw) (1994) is at Aminet. It was not unpacked for this page.

## Related formats

- [ILBM](../i/ilbm.md): the format of the pictures that cpraw writes, by their names

## Technical specification

The readme gives two facts: the picture has the full resolution of the digitizer, and it has 16 bits in a pixel. How the bits are shared between red, green and blue isn't told, and neither is the size.

## Open questions and notes

- The package has a longer text, `cpraw.doc`, that may tell more

## Sources

- Date: [cpraw](https://aminet.net/package/gfx/conv/cpraw), whose text file is dated 2 June 1994
