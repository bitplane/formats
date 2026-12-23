---
id: openraster
name: "OpenRaster"
also_known_as: []
kinds: ["raster"]
extensions: ["ora"]
mime_types: ["image/openraster"]
platforms: []
developers: []
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "OpenRaster"
  pronom: ["fmt/998"]
  wikidata: []
  loc: []
  dexvert: ["ora"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# OpenRaster

OpenRaster is a file format for layered raster images. It is designed to be an open alternative to Photoshop's [PSD](../p/psd.md) format, and similar formats used by graphics editors. It uses [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) as a container format.

## How to recognise it

One of the files in the ZIP container is named "`mimetype`", and its contents are the ASCII string "`image/openraster`". Ideally, that's the first file in the container, and it's stored without compression.

Names other tools give it: `OpenRaster Image Format`, `OpenRaster bitmap`, `image/openraster`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| OpenRaster Image Format | not given | [fmt/998](https://pronom.nationalarchives.gov.uk/fmt/998) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| image-extras | reads |
| deark | decodes the picture |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Krita](../k/krita.md)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)

## Documentation

- [OpenRaster Specification](https://www.openraster.org/)
- [Draft OpenRaster Specification](http://www.freedesktop.org/wiki/Specifications/OpenRaster/Draft/)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/OpenRaster)
- <http://www.freedesktop.org/wiki/Specifications/OpenRaster/>

## Samples

- <http://gitorious.org/openraster/openraster-example-files/trees/master>
- [dexvert samples: ora](https://sembiance.com/fileFormatSamples/image/ora/)

## Original software

None recorded yet.

## Related formats

- [XML](https://fileformats.archiveteam.org/wiki/XML) - Used by some of the internal files
- [PNG](../p/png.md) - Used by some of the internal files

## Technical specification

Not written yet.

## Open questions and notes

- both read the flattened mergedimage.png inside, not the layers

## Sources

- Date: <https://www.wikidata.org/wiki/Q747906>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OpenRaster), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1309
- [dexvert: `src/format/image/ora.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ora.js)
- [im: `coders/ora.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/ora.c)
