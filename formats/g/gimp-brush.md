---
id: gimp-brush
name: "GIMP Brush"
also_known_as: []
kinds: ["raster"]
extensions: ["gbr", "gpb"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1996"
registry_ids:
  just_solve: "GIMP Brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gimpBrush"]
opened_by: "library"
status: researched
needs: ["date"]
---

# GIMP Brush

GIMP Brush, or GIMP Basic Brush, is one of the formats used by the [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) image editor to store a brush or texture. It is effectively a raster image format.

## How to recognise it

The usual filename extension, at least for current versions of GIMP, is .gbr. Some sources also list .gpb.

The ASCII characters "`GIMP`" appear at offset 20.

Names other tools give it: `GIMP Brush`, `GIMP brush data`, `image/x-gimp-gbr`, `Gimp Brush :gbr:`.

## Versions and variants

| Version | Difference | Source |
|---|---|---|
| 1 | no `GIMP` signature and no spacing | GIMP |
| 2 | the usual one | GIMP |
| 3 | 16-bit floating-point values | GIMP |

## What opens it

| Program | What it does |
|---|---|
| GIMP | original program: reads and writes |
| Pillow | reads |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GIMP paintbrush format](https://developer.gimp.org/core/standards/gbr/), GIMP's own description

## Samples

- [dexvert samples: gimpBrush](https://sembiance.com/fileFormatSamples/image/gimpBrush/)

## Original software

- [GIMP](https://www.gimp.org/), open source; writes the format

## Related formats

- [GIMP Animated Brush](../g/gimp-animated-brush.md)
- [GIMP palette](../g/gimp-palette.md) and [GIMP gradient](../g/gimp-gradient.md): other sets for the program
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
There is a third kind of GIMP brush file, GIMP Parametric Brush (.vbr), but it is probably of little interest to applications other than GIMP.

## Technical specification

From GIMP's description of version 2: the size of the header, the version, width, height and bytes per pixel, with 4 bytes each. `GIMP`, the spacing between dabs of the brush and a name follow. Then come the pixels without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Brush), CC0
- [dexvert: `src/format/image/gimpBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpBrush.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 175
- [GIMP paintbrush format](https://developer.gimp.org/core/standards/gbr/)
