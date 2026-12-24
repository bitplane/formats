---
id: cubicomp-picturemaker
name: "Cubicomp PictureMaker"
also_known_as: ["PictureMaker", ".r8 .g8 .b8 files"]
kinds: ["raster image", "texture"]
extensions: ["r8", "g8", "b8", "a8"]
mime_types: []
platforms: []
developers: ["Cubicomp"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples", "platform", "software that opens it"]
---

# Cubicomp PictureMaker

Pictures of Cubicomp's PictureMaker, a system for 3D models and animation in broadcasting. One picture is spread over three files, for red, green and blue, and a fourth one can hold the transparency.

## How to recognise it

Look for files with the same name and the endings `.r8`, `.g8`, `.b8` and perhaps `.a8`. The files that TrID's author looked at start with these bytes:

| File | First bytes (hex) |
|---|---|
| `.r8` | `16 0C FF 02`, then 12 zeros |
| `.g8` | `26 0C FF 02`, then 12 zeros |
| `.b8` | `36 0C FF 02`, then 12 zeros |

## Versions and variants

- True colour: three files with 8 bits per pixel each, and an optional `.a8` for transparency
- There are also single files with a palette of 8 bits. Image Alchemy couldn't read those.

## What opens it

No program for current systems was found.

## Documentation

- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf), page 116: what the files are for, but not their layout
- TrID signatures for [red](https://github.com/yangg1g/unpacktools/blob/95a025088a0611e7a8dec60e0bbb2e11054979b8/TrIDNet_1.8/triddefs_xml/bitmap-cubic-r.trid.xml), green and blue, made from 15 files each

## Samples

None recorded yet.

## Original software

- PictureMaker, by Cubicomp
- Image Alchemy could read and write the true colour files

## Related formats

None known.

## Technical specification

Each file holds one colour with 8 bits per pixel. According to the Image Alchemy manual, PictureMaker itself works only with pictures of 512 × 488 pixels.

The layout after the first 16 bytes isn't known, nor whether the pixels are packed.

## Open questions and notes

- The manual warns that this isn't the same as IBM's Picture Maker.

## Sources

- Date: no source
- [Image Alchemy manual](http://tex.imm.uran.ru/alchemy.pdf)
- [red](https://github.com/yangg1g/unpacktools/blob/95a025088a0611e7a8dec60e0bbb2e11054979b8/TrIDNet_1.8/triddefs_xml/bitmap-cubic-r.trid.xml)
