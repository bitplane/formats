---
id: clip-studio-paint
name: "Clip Studio Paint (CLIP)"
also_known_as: []
kinds: ["raster"]
extensions: ["clip"]
mime_types: ["image/vnd.clip"]
platforms: []
developers: ["Celsys"]
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification", "samples"]
---

# Clip Studio Paint (CLIP)

Drawings from Clip Studio Paint, a program by Celsys for comics, painting and animation. The program is from 2012, but it has used this format only since 2016.

## How to recognise it

The files start with `CSFCHUNK`, with `CHNKHead` at 24 and `CHNKExta` at 80.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| clip_to_psd | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://raw.githubusercontent.com/dobrokot/clip_to_psd/main/README.md>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Manga Studio 5 and early Clip Studio Paint](../m/manga-studio-5-lip.md): the `.lip` files that the program made before
- [Photoshop](../p/psd.md): `clip_to_psd` converts to it

## Technical specification

The file is a row of parts whose names start with `CHNK`. It holds an SQLite database. The page of `clip_to_psd` says it converts pictures, text and some of the filter layers, but not drawn lines kept as shapes, tone, animation or 3D.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Clip Studio Paint](https://en.wikipedia.org/wiki/Clip_Studio_Paint) (the extension came with version 1.5.4; the program is from 2012)
- <https://github.com/dobrokot/clip_to_psd>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [IANA: image/vnd.clip](https://www.iana.org/assignments/media-types/image/vnd.clip)
