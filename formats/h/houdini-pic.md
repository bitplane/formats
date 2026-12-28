---
id: houdini-pic
name: "Houdini picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "picnc", "pic.gz", "pic.Z"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["SideFX"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "documentation"]
---

# Houdini picture

The own picture format of Houdini, a program for 3D effects in films. It has nothing to do with other pictures that end in `.pic`.

## How to recognise it

Not known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.pic` | the usual picture |
| `.pic.gz`, `.pic.Z` | the same, packed with gzip or compress |
| `.picnc` | written by Houdini Apprentice, the non-commercial version. The full version doesn't open it |

## What opens it

| Program | What it does |
|---|---|
| Houdini | the closed program. Its tool `icp` converts to and from other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Houdini manual: Image formats](https://www.sidefx.com/docs/houdini/io/formats/image_formats.html)

## Samples

None recorded yet.

## Original software

- [Houdini 6.5.51](https://archive.org/details/houdini-6.5.51-irix.tar) for IRIX, the package of the makers; its description there says 6.5.67. It was not opened for this page

## Related formats

- [Houdini Random Access Texture](../h/houdini-rat.md): Houdini's format for textures
- [Houdini geometry (geo, bgeo)](../h/houdini-geometry.md): the models of the same program

## Technical specification

Not known in detail. The manual says that the file holds colours, information about the colour map and the size of the picture, and that it is packed by counting equal values in a row.

The manual also names source code that reads and writes the format: `sidefx.Pic.tar.Z`, in the folder `houdini/public` of Houdini. In 2005 somebody at SideFX wrote that the format is kept because the firm has full control of it.

## Open questions and notes

- A user of the SideFX forum looked for the source code and didn't find it in Houdini.
- A search of GitHub found no reader.
- Still to find: the example source code that came with Houdini

## Sources

- Date: no source
- [SideFX forum: Pic structure](https://www.sidefx.com/forum/post/277672/): question about the source code
- [SideFX forum: How to import pic for texturing](https://www.sidefx.com/forum/topic/5049/): remarks from 2005
- [Houdini manual: Image formats](https://www.sidefx.com/docs/houdini/io/formats/image_formats.html)
