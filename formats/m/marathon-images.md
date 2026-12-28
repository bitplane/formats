---
id: marathon-images
name: "Marathon images file"
also_known_as: ["Aleph One interface images"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["imgA"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Bungie"]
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
needs: ["date", "samples"]
---

# Marathon images file

The file with full-screen pictures of the games Marathon 2 and Marathon Infinity, such as title screens and backgrounds of the menus. Aleph One, the open continuation of the engine, uses it too.

## How to recognise it

The name ends in `.imgA`. On a Macintosh the type is `img2` or `img∞`. The file has one of two forms, described below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Aleph One](https://github.com/Aleph-One-Marathon/alephone) | plays the games; reads the pictures from both forms |

## Documentation

- [Aleph One, `images.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderOther/images.cpp): opens both forms and draws the pictures

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Marathon shapes collections](../m/marathon-shapes.md): walls, monsters and weapons of the same games
- [PICT](../p/pict.md): the kind of picture inside

## Technical specification

| Form | What is inside |
|---|---|
| Macintosh | resources of the type `PICT` for pictures and `clut` for colour tables |
| Windows | a WAD file of Marathon, with entries `pict` and `clut` |

Aleph One first tries the Macintosh form and then the other one, which it calls "M2 Win95 style". Versions of a picture for 16 and 32 bits per pixel can have a number 1000 and 2000 higher.

## Open questions and notes

- Not checked: a list of file endings names `.fnta` as a font file of Marathon 2 and Aleph One.

## Sources

- Date: no source
- [Aleph One, `Info.plist`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Xcode/App_Resources/AlephOne/Info.plist)
- [Aleph One, `images.cpp`](https://github.com/Aleph-One-Marathon/alephone/blob/728bc217f1c74b26804a0a9e7d6fcd4f89628bad/Source_Files/RenderOther/images.cpp)
