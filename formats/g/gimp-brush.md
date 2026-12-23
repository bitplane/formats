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
status: draft
needs: ["date", "versions"]
---

# GIMP Brush

GIMP Brush, or GIMP Basic Brush, is one of the formats used by the [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) image editor to store a brush or texture. It is effectively a raster image format.

## How to recognise it

The usual filename extension, at least for current versions of GIMP, is .gbr. Some sources also list .gpb.

The ASCII characters "`GIMP`" appear at offset 20.

Names other tools give it: `GIMP Brush`, `GIMP brush data`, `image/x-gimp-gbr`, `Gimp Brush :gbr:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [The GIMP Paintbrush File Format Version 2](http://www.cinepaint.org/more/docs/gbr.html)

## Samples

- [dexvert samples: gimpBrush](https://sembiance.com/fileFormatSamples/image/gimpBrush/)

## Original software

None recorded yet.

## Related formats

- [GIMP Animated Brush](../g/gimp-animated-brush.md)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
There is a third kind of GIMP brush file, GIMP Parametric Brush (.vbr), but it is probably of little interest to applications other than GIMP.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Brush), CC0
- [dexvert: `src/format/image/gimpBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpBrush.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 175
