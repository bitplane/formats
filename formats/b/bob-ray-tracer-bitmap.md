---
id: bob-ray-tracer-bitmap
name: "Bob ray tracer bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["bob"]
mime_types: []
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Bob ray tracer bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bobRayTracerBitmap"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Bob ray tracer bitmap

Bob ray tracer bitmap refers to the raster image format used for output by the Bob ray tracer software. See [Bob ray tracer scene description](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description) for more information about Bob.

## How to recognise it

Names other tools give it: `deark: bob`, `Bob :bob:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: its source reads the palette and plain 8-bit pixels |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Photorealism and Ray Tracing in C](http://www.fileformat.info/resource/book/1558512470/index.htm) - book by Christopher D. Watkins, Stephen B. Coy, Mark Finlay
- [Vivid and Bob File Format Summary](https://www.fileformat.info/format/vividbob/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) - Related information, but doesn't mention this format directly

## Samples

- <http://www.fileformat.info/format/vividbob/sample/index.htm> → MARBLES.BOB
- [dexvert samples: bobRayTracerBitmap](https://sembiance.com/fileFormatSamples/image/bobRayTracerBitmap/)

## Original software

None recorded yet.

## Related formats

- [Bob ray tracer scene description](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description)
- [Vivid scene description](https://fileformats.archiveteam.org/wiki/Vivid_scene_description)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The format appears to be a simple uncompressed paletted image format. A file begins with 4 bytes for the dimensions, then 768 bytes for the palette. The rest of the file is the image pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Bob_ray_tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_bitmap), CC0
- [dexvert: `src/format/image/bobRayTracerBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bobRayTracerBitmap.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 73
