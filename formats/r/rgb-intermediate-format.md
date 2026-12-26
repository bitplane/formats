---
id: rgb-intermediate-format
name: "RGB Intermediate Format"
also_known_as: []
kinds: ["raster"]
extensions: ["rgb"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "RGB Intermediate Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rgbIntermediate"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# RGB Intermediate Format

Colour pictures for Atari ST computers, kept as three grey pictures: one for red, one for green and one for blue. They have 320×200 pixels and 4,096 colours. A program can show the three quickly one after another.

## How to recognise it

There is no signature. The file is exactly 96,102 bytes long. The extension is `.rgb`, which many other formats also use.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: rgbIntermediate](https://sembiance.com/fileFormatSamples/image/rgbIntermediate/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): each of the three parts has the size of such a file

## Technical specification

From RECOIL's source. The file has three parts of 32,034 bytes: red, green and blue. Each has 34 bytes in front and then an ordinary Atari screen of 320×200 with 16 values.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RGB_Intermediate_Format), CC0
- [dexvert: `src/format/image/rgbIntermediate.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rgbIntermediate.js)
- [recoil: `recoil.fu` line 13075](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13075)
