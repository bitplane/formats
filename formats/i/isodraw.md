---
id: isodraw
name: "Arbortext IsoDraw illustration"
also_known_as: ["IsoDraw Document", "ISOZ", "IDRZ", "IDR"]
kinds: ["vector", "3D model or scene"]
extensions: ["iso", "isoz", "idr", "idrz"]
mime_types: []
platforms: ["Windows"]
developers: ["PTC"]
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
needs: ["date", "samples", "original software", "reverse engineering"]
---

# Arbortext IsoDraw illustration

Technical drawings of Arbortext IsoDraw by PTC: pictures of machines and their parts in perspective, for manuals and lists of spare parts. They are drawn by hand or made from CAD data, and can hold 3D data as well. A file can have several saved views. It has nothing to do with disc images, which share the ending `.iso`.

## How to recognise it

By TrID's list, made from 5 files, an IsoDraw file starts with `ISOF`. The texts `$ROOT` and `LAYER` occur in it. A disc image with the ending `.iso` doesn't start that way.

The first bytes of the compressed kinds aren't known.

## Versions and variants

| Ending | What it is |
|---|---|
| `.iso` | the ordinary file. IsoDraw 7.4 can also save the forms of 7.1, 7.0 and 6; newer features are lost then. Version 6 can't hold 3D data |
| `.isoz` | the same, compressed |
| `.idr` | another of the program's own formats, by the help |
| `.idrz` | "packed", for publishing: smaller, but without the small previews and without much of the 3D data. PTC says not to use it as an archive |

IsoDraw also saves CGM pictures, in 2D only. Those are a format of their own, see [CGM](../c/cgm.md).

## What opens it

| Program | What it does |
|---|---|
| Arbortext IsoDraw (Windows, closed) | the program itself |
| Arbortext IsoView (Windows, closed) | shows `.iso` and `.isoz` |
| Arbortext Editor (Windows, closed) | shows `.iso` and `.isoz` in documents, and can turn `.iso` into others such as SVG when it publishes |

## Documentation

No description of the bytes was found.

- [ISO](https://support.ptc.com/help/arbortext/r8.1.2.0/en/editor/editor_help/help6750.html) in the help of Arbortext Editor 8.1.2
- [ISOZ](https://support.ptc.com/help/arbortext/r8.1.2.0/en/editor/editor_help/help6539.html) in the same help
- [Saving older ISO files](https://support.ptc.com/help/isodraw/r7.4/en/isodraw_top_toc/iso18707.html) in the help of IsoDraw 7.4
- [Saving packed IDRZ files](https://support.ptc.com/help/isodraw/r7.4/en/isodraw_top_toc/iso18708.html) in the same help
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/iso-isodraw.trid.xml), from 5 files
- [Arbortext IsoDraw](https://www.ptc.com/en/products/arbortext/isodraw) at PTC's site

## Samples

None recorded yet.

## Original software

PTC still [sells IsoDraw](https://www.ptc.com/en/products/arbortext/isodraw). No older copy was found.

## Related formats

- [CGM](../c/cgm.md): the open format that is used for the same kind of picture

## Technical specification

The layout isn't known beyond `ISOF` at the start.

## Open questions and notes

- IsoDraw can save the same drawing in its own format and as CGM, which is documented. Pairs of such files would help to work out the layout.

## Sources

- Date: no source
- [ISO](https://support.ptc.com/help/arbortext/r8.1.2.0/en/editor/editor_help/help6750.html)
- [ISOZ](https://support.ptc.com/help/arbortext/r8.1.2.0/en/editor/editor_help/help6539.html)
- [Saving older ISO files](https://support.ptc.com/help/isodraw/r7.4/en/isodraw_top_toc/iso18707.html)
- [Saving packed IDRZ files](https://support.ptc.com/help/isodraw/r7.4/en/isodraw_top_toc/iso18708.html)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/iso-isodraw.trid.xml)
- [Arbortext IsoDraw](https://www.ptc.com/en/products/arbortext/isodraw)
