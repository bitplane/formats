---
id: magick-persistent-cache
name: "Magick Persistent Cache"
also_known_as: []
kinds: ["raster"]
extensions: ["mpc", "cache"]
mime_types: []
platforms: []
developers: ["ImageMagick"]
first_released: "<=2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Magick Persistent Cache"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Magick Persistent Cache

A way for ImageMagick to keep a picture on disk so that its next command can use it at once. It is meant for temporary files and very large pictures. There are two files: `.mpc` describes the picture, and `.cache` holds the pixels just as they are in memory.

## How to recognise it

In ImageMagick 6 and 7, the `.mpc` file begins with `id=MagickPixelCache`. The ArchiveTeam wiki gives `id=MagickCache`, which may be from older versions.

## Versions and variants

The layout of the pixels depends on the version and the settings of ImageMagick. A file holds a "signature" number that has to match the program that opens it. No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes files made by a matching version |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImageMagick examples: file handling](https://usage.imagemagick.org/files/#mpc)
- [ImageMagick source: `mpc.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/mpc.c)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MIFF](../m/miff.md): the `.mpc` file looks much like its header
- [Raw bitmap](../r/raw-bitmap.md): the `.cache` file is one

## Technical specification

The `.mpc` file starts with lines of text of the form `name=value`, such as `class`, `colors`, `columns`, `rows`, `depth`, `colorspace` and `number-channels`. The `.cache` file is a plain, unpacked copy of the memory.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Magick_Persistent_Cache>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Magick_Persistent_Cache), CC0
- [ImageMagick: `coders/mpc.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/mpc.c)
- <https://usage.imagemagick.org/files/>
- [ImageMagick 6: `coders/mpc.c`](https://github.com/ImageMagick/ImageMagick6/blob/main/coders/mpc.c)
