---
id: mtv-ray-tracer-bitmap
name: "MTV ray tracer bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "mtv"]
mime_types: []
platforms: []
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "MTV ray tracer bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mtv"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# MTV ray tracer bitmap

MTV ray tracer bitmap refers to the output format of the MTV ray tracer program by Mark T. VandeWettering. It is a simple uncompressed truecolor raster image format, similar to [binary PPM format](https://fileformats.archiveteam.org/wiki/Netpbm_formats). Its name comes from the author's initials, not the Music Television cable channel, so the slogan "I Want My MTV!" doesn't apply to it.

MTV format can also be used by Rayshade (see [Rayshade scene description](https://fileformats.archiveteam.org/wiki/Rayshade_scene_description)). Rayshade reportedly also uses a multi-image extension of it, consisting of multiple files concatenated together.

MTV uses [NFF](https://fileformats.archiveteam.org/wiki/NFF) as its input format.

## How to recognise it

The MTV software uses a filename extension of .pic. Third-party applications that support this format sometimes use .mtv instead.

Names other tools give it: `zlib compressed data`, `MTV / Rayshade :mtv:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads and writes |
| netpbm mtvtoppm | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): mtvtoppm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [MTV source code](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/MTV/MTV.LHA)

## Documentation

### More links

- [MTV File Format Summary](https://www.fileformat.info/format/mtv/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: mtv](https://sembiance.com/fileFormatSamples/image/mtv/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MTV_ray_tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MTV_ray_tracer_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/mtv.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mtv.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 260
