---
id: mtv-ray-tracer-bitmap
name: "MTV ray tracer bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "mtv"]
mime_types: []
platforms: []
developers: ["Mark T. VandeWettering"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "MTV ray tracer bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mtv"]
opened_by: "library"
status: researched
needs: []
---

# MTV ray tracer bitmap

Pictures made by the MTV ray tracer, a free program from 1988 by Mark T. VandeWettering. The Rayshade program can write the format too.

## How to recognise it

There is no signature. The file begins with the width and the height as text, such as `640 480`, and a new line. The program itself uses `.pic`; others use `.mtv`.

Names other tools give it: `MTV / Rayshade :mtv:`.

## Versions and variants

There is only one version. Rayshade is said to put several pictures one after another in a file.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| [Netpbm `mtvtoppm`](https://netpbm.sourceforge.net/doc/mtvtoppm.html) | reads |
| wuimg, abydos | read |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| XnView | named in its format list, depth unknown |
| Tom's Viewer | old program that dexvert uses to convert the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MTV File Format Summary](https://www.fileformat.info/format/mtv/egff.htm), from the Encyclopedia of Graphics File Formats. It quotes the author's own description
- [MTV.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMTV%2FMTV.TXT): the author's description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: mtv](https://sembiance.com/fileFormatSamples/image/mtv/)

## Original software

- [MTV source code](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/MTV/MTV.LHA)

## Related formats

- [PBM, PGM and PPM](../p/pbm-pgm-ppm.md): binary PPM is almost the same

## Technical specification

The width, a space, the height and a new line, all as text. Then three bytes per pixel: red, green, blue, from the top row down.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MTV_ray_tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MTV_ray_tracer_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/mtv.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mtv.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 260
- <https://www.fileformat.info/format/mtv/egff.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
