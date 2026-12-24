---
id: gimp-pattern
name: "GIMP Pattern"
also_known_as: []
kinds: ["raster"]
extensions: ["pat"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1996"
registry_ids:
  just_solve: "GIMP Pattern"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gimpPattern"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GIMP Pattern

GIMP Pattern is a format used by the [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) image editor to store a pattern. It is effectively a raster image format.

## How to recognise it

The ASCII characters "`GPAT`" appear at offset 20.

Names other tools give it: `GIMP Pattern`, `GIMP pattern data`, `Gimp Pattern :gpat:`, `image/x-gimp-pat`, `Format: Gimp Pattern`.

## Versions and variants

Only version 1 is known.

## What opens it

| Program | What it does |
|---|---|
| GIMP | original program: reads and writes |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GIMP pattern format](https://developer.gimp.org/core/standards/pat/), GIMP's own description

## Samples

- [dexvert samples: gimpPattern](https://sembiance.com/fileFormatSamples/image/gimpPattern/)

## Original software

- [GIMP](https://www.gimp.org/), open source; writes the format

## Related formats

- [GIMP Brush](../g/gimp-brush.md): almost the same layout
- [GIMP palette](../g/gimp-palette.md) and [GIMP gradient](../g/gimp-gradient.md): other sets for the program

## Technical specification

From GIMP's description: a header with its own size, the version, width, height, bytes per pixel, `GPAT` and a name. The pixels follow without packing.

## Open questions and notes

- Needlework programs have other `.pat` files, among them [PCStitch](../p/pcstitch-pattern.md), [DesignaKnit](../d/designaknit-stitch-pattern.md), [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md), [Innova quilting machines](../i/innova-autopilot-pat.md) and [Saurer SHC](../s/saurer-shc-embroidery.md).

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Pattern), CC0
- [dexvert: `src/format/image/gimpPattern.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpPattern.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 177
- [GIMP pattern format](https://developer.gimp.org/core/standards/pat/)
