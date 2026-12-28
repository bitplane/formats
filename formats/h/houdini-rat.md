---
id: houdini-rat
name: "Houdini Random Access Texture"
also_known_as: ["RAT"]
kinds: ["texture"]
extensions: ["rat", "ratnc"]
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
needs: ["date", "samples", "specification"]
---

# Houdini Random Access Texture

Textures for Houdini, a program for 3D effects in films. A renderer can load the part of the picture that it needs, without the rest. The file holds smaller copies too, and any number of channels.

## How to recognise it

From TrID: `fbtH`, `05 00 00 00`, and `78 5E ED` at offset 64. The last bytes look like the start of zlib data. TrID's list is based on 12 files.

## Versions and variants

`.ratnc` is written by Houdini Apprentice, the non-commercial version. The full version does not open it.

## What opens it

| Program | What it does |
|---|---|
| Houdini | the closed program. Its tools `iconvert` and `imaketx` convert other pictures to `.rat` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Houdini manual: Image formats](https://www.sidefx.com/docs/houdini/io/formats/image_formats.html)
- [Karma manual: Textures](https://www.sidefx.com/docs/houdini/solaris/kug/textures.html)

## Samples

None recorded yet.

## Original software

- [Houdini 6.5.51](https://archive.org/details/houdini-6.5.51-irix.tar) for IRIX, the package of the makers; its description there says 6.5.67. It was not opened for this page

## Related formats

- [OpenEXR](../o/openexr.md): `dsmconvert`, a tool of Houdini, turns RAT files with depth into OpenEXR
- [Houdini picture](houdini-pic.md): Houdini's format for whole pictures
- [Houdini geometry (geo, bgeo)](../h/houdini-geometry.md): the models of the same program

## Technical specification

Not known. The maker calls it an internal format, and its manual says that only Houdini's tools and its Karma renderer read it. A search of GitHub found no reader.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Houdini manual: Image formats](https://www.sidefx.com/docs/houdini/io/formats/image_formats.html): purpose, `.ratnc`, depth files
- [Karma manual: Textures](https://www.sidefx.com/docs/houdini/solaris/kug/textures.html): smaller copies, tools
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
