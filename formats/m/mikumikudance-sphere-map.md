---
id: mikumikudance-sphere-map
name: "MikuMikuDance sphere map"
also_known_as: ["SPH", "SPA"]
kinds: ["texture", "raster"]
extensions: ["sph", "spa"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type"]
---

# MikuMikuDance sphere map

A picture that gives a shine to a model in MikuMikuDance, a program for 3D dance films. It works like a reflection: it moves when the model or the camera moves. The file is an ordinary picture, mostly a [BMP](../b/bmp.md), with another extension.

## How to recognise it

The extension is `.sph` or `.spa`. The bytes are those of the picture format, so a BMP file starts with `BM`. Data files of measuring instruments also use `.spa`, for example those that start with `Spectral Data File`.

## Versions and variants

`.sph` files are meant to be multiplied with the colours of the model, and `.spa` files to be added to them. The difference is in the use and not in the file. In later editors a switch in the model decides it.

## What opens it

| Program | What it does |
|---|---|
| any picture viewer | after the extension is changed to that of the real format, for example `.bmp` |
| [MMD Tools](https://github.com/sugiany/blender_mmd_tools) | add-on for Blender; loads the pictures with a model |

## Documentation

- [LearnMMD: file types](https://learnmmd.com/StartHere/filetypes.html): what each extension of the program means
- [LearnMMD: `.sph` and `.spa` files](https://learnmmd.com/http:/learnmmd.com/pmd-editor-basics-sph-and-spa-files-add-sparkle/): how to make and use them; the comments explain multiplying and adding
- [MMD Tools, change 17](https://github.com/sugiany/blender_mmd_tools/pull/17): how the add-on mixes the colours
- [TrID: Spectral Data](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spa.trid.xml): one of the other formats with this extension

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PMD model (MikuMikuDance)](../m/mikumikudance-pmd.md) and [MikuMikuDance model, extended (PMX)](../m/mikumikudance-pmx.md): the models that use these pictures
- [BMP](../b/bmp.md): the usual real format

## Technical specification

Not described in the sources opened here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [LearnMMD: file types](https://learnmmd.com/StartHere/filetypes.html)
- [LearnMMD: `.sph` and `.spa` files](https://learnmmd.com/http:/learnmmd.com/pmd-editor-basics-sph-and-spa-files-add-sparkle/)
- [MMD Tools, change 17](https://github.com/sugiany/blender_mmd_tools/pull/17)
- [TrID: Spectral Data](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spa.trid.xml)
