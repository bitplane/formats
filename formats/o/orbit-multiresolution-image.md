---
id: orbit-multiresolution-image
name: "Orbit Multiresolution Image"
also_known_as: ["OMI"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["omi"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Orbit"]
first_released: "<=2019"
date_basis: "sourced limit: the maker's page on the format for version 11.1 was last changed on 25 March 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# Orbit Multiresolution Image

An `.omi` file holds one large picture for a map, such as an aerial photograph, in several resolutions and cut into tiles, so that a program can show any part of it quickly. It is the own raster format of Orbit, a family of programs for maps. The maker says that files of more than 100 GB are possible.

## How to recognise it

By the ending `.omi`. How the files begin is not known.

## Versions and variants

- Pictures have 1, 8, 24 or 32 bits per pixel: black and white, grey, RGB, or RGB with an alpha channel.
- The tiles are compressed with loss, by JPEG techniques, or without loss; the maker advises PNG for that. The page for version 11.1 also names JPEG 2000 as a choice.

## What opens it

| Program | What it does |
|---|---|
| Orbit | the maker's program shows the files, and makes them from other pictures with its tools "Make Multiresolution Image", "Convert" and "Optimize" |

This comes from the maker's documentation. No files have been opened to test it.

## Documentation

- [Orbit Multiresolution Image](https://kb.orbitgt.com/262/technology/supported_formats/image/omi), the maker's page, version 26.2
- The same for [11.0](https://kb.orbitgt.com/110/technologies/resources/image/omi), [11.1](https://kb.orbitgt.com/111/technologies/resources/image/multiresolution) and [11.2](https://kb.orbitgt.com/112/technologies/resources/image/omi)

These pages say what the format can hold, not how the files are laid out.

## Samples

None recorded yet.

## Original software

Not found: the pages of the maker that were read have no public download.

## Related formats

- [Orbit vector files](orbit-vector.md): the vector formats of the same programs
- [Enhanced Compressed Wavelet](../e/ecw.md) and [GeoTIFF](../g/geotiff.md): other formats for large map pictures

## Technical specification

The picture is stored as a pyramid: the full picture and smaller copies of it, each divided into tiles. Files with the same name can lie beside it:

| Ending | What it holds |
|---|---|
| `.oiw` | the place of the picture on the map, a world file |
| `.olg` | the legend |
| `.ord`, `.prj` | the coordinate system |

The layout inside the `.omi` file is not published.

## Open questions and notes

- When the format was first used is not known; version 11 of the program had it already.

## Sources

- [Orbit Multiresolution Image, version 26.2](https://kb.orbitgt.com/262/technology/supported_formats/image/omi)
- [Version 11.0](https://kb.orbitgt.com/110/technologies/resources/image/omi), [version 11.1](https://kb.orbitgt.com/111/technologies/resources/image/multiresolution) and [version 11.2](https://kb.orbitgt.com/112/technologies/resources/image/omi)
