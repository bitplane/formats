---
id: bob-ray-tracer-bitmap
name: "Bob ray tracer bitmap"
also_known_as: ["BOB"]
kinds: ["raster"]
extensions: ["bob"]
mime_types: []
platforms: []
developers: ["Stephen Coy"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Bob ray tracer bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bobRayTracerBitmap"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Bob ray tracer bitmap

Bob ray tracer bitmap refers to the raster image format used for output by the Bob ray tracer software. See [Bob ray tracer scene description](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description) for more information about Bob.

## How to recognise it

There is no signature. The size of the file is width × height + 772 bytes. The extension is `.bob`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: its source reads the palette and plain 8-bit pixels |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c), module `bob`
### More links
- [Photorealism and Ray Tracing in C](http://www.fileformat.info/resource/book/1558512470/index.htm), the book that Bob came with, by Christopher D. Watkins, Stephen B. Coy and Mark Finlay; its author says that it describes the formats
- [Vivid and Bob File Format Summary](https://www.fileformat.info/format/vividbob/egff.htm), about the scene files

## Samples

- [dexvert samples: bobRayTracerBitmap](https://sembiance.com/fileFormatSamples/image/bobRayTracerBitmap/)
- [MARBLES.BOB](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVIVIDBOB%2FMARBLES.BOB), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None found. In December 2026 archive.org was searched for the author, the book and the program, without a result. The program came with the source on the disk of the book, see the page of [Just Solve](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description).

## Related formats

- [Bob ray tracer scene description](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description)
- [Vivid scene description](https://fileformats.archiveteam.org/wiki/Vivid_scene_description)

## Technical specification

From deark's source. The width and the height come first, 2 bytes each, little-endian. Then come 256 colours of 3 bytes each and the pixels, one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Bob_ray_tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Bob_ray_tracer_bitmap), CC0
- [dexvert: `src/format/image/bobRayTracerBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bobRayTracerBitmap.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 73
- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [Vivid and Bob File Format Summary](https://www.fileformat.info/format/vividbob/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
