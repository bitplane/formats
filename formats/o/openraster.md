---
id: openraster
name: "OpenRaster"
also_known_as: ["ORA"]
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
status: researched
needs: []
---

# OpenRaster

Pictures with layers, meant for moving work between painting programs. It was proposed in 2006 by Boudewijn Rempt and Cyrille Berger as an open alternative to Photoshop's [PSD](../p/psd.md).

## How to recognise it

A ZIP file. The first file inside must be called `mimetype`, unpacked, with the text `image/openraster`. The extension is `.ora`.

Names other tools give it: `OpenRaster Image Format`, `OpenRaster bitmap`, `image/openraster`.

## Versions and variants

The specification on the website is version 0.0.6, dated 2018. PRONOM has one entry without a version, [fmt/998](https://pronom.nationalarchives.gov.uk/fmt/998).

## What opens it

| Program | What it does |
|---|---|
| Krita, GIMP, MyPaint, Scribus | support it, according to the specification's website |
| ImageMagick | reads the finished picture, not the layers |
| image-extras | reads the finished picture, not the layers |
| deark | takes out the pictures inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenRaster specification](https://www.openraster.org/)
- [Wikipedia: OpenRaster](https://en.wikipedia.org/wiki/OpenRaster)

## Samples

- <http://gitorious.org/openraster/openraster-example-files/trees/master>
- [dexvert samples: ora](https://sembiance.com/fileFormatSamples/image/ora/)

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the layers inside
- [Krita](../k/krita.md): the format of one of the programs

## Technical specification

The ZIP file has:

| File | What it is |
|---|---|
| `mimetype` | the kind of file |
| `stack.xml` | the list of layers, with their places and how they are mixed |
| `data/` | the layers, as PNG files |
| `Thumbnails/thumbnail.png` | a small copy, at most 256×256 |
| `mergedimage.png` | the finished picture |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q747906>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OpenRaster), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1309
- [dexvert: `src/format/image/ora.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ora.js)
- [im: `coders/ora.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/ora.c)
- <https://www.openraster.org/>
- <https://www.openraster.org/baseline/file-layout-spec.html>
