---
id: msx2-dynamic-publisher
name: "MSX2 Dynamic Publisher (stamp, screen, font)"
also_known_as: []
kinds: ["raster"]
extensions: ["stp", "pct", "fnt", "pap"]
mime_types: []
platforms: ["MSX2"]
developers: ["Radarsoft"]
first_released: "1987"
date_basis: "sourced; the year printed on the box"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dynamicPublisherScreen", "dynamicPublisherStamp"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MSX2 Dynamic Publisher (stamp, screen, font)

Black-and-white pages, pictures and fonts from Dynamic Publisher, a page design program for MSX2 computers by the Dutch company Radarsoft.

## How to recognise it

| Extension | Begins with | What it is |
|---|---|---|
| `.pct` | `DYNAMIC PUBLISHER SCREEN` | page of 512×704 pixels |
| `.pap` | `Dynamic Publisher Screen` | page |
| `.fnt` | `DYNAMIC PUBLISHER FONT` or `Dynamic Publisher Font II` | font |
| `.stp` | width and height, or `Dynamic Publisher Stamp` | small picture |

The names in small letters are probably from a later version.

RECOIL also accepts files where `E U R O` stands in place of `DYNAMIC`.

Names other tools give it: `Dynamic Publisher Picture/Screen`, `Dynamic Publisher screen`, `Dynamic Publisher Stamp`.

## Versions and variants

No list of versions was found. Some discs say 1988, but the box and the program say 1987.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes pages (`.pct`), the older fonts, and stamps without a signature |
| MSX Sketch Tools and MSX Viewer | name the formats on their website |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php), by MarMSX

RECOIL's source is the best description of the layout.

## Samples

- [dexvert samples: dynamicPublisherScreen](https://sembiance.com/fileFormatSamples/image/dynamicPublisherScreen/)
- [dexvert samples: dynamicPublisherStamp](https://sembiance.com/fileFormatSamples/image/dynamicPublisherStamp/)

## Original software

- [Dynamic Publisher at Generation MSX](https://www.generation-msx.nl/software/radarsoft/dynamic-publisher/2585/): facts about the program, no download

## Related formats

- [Dynamic Publisher document](../d/dynamic-publisher-document.md): the program's documents and texts

## Technical specification

From RECOIL's source. In `.pct` files the packed pixels begin at offset 384, and in `.fnt` files at offset 512. A page is 512×704 pixels and a font sheet is 512×160, one bit per pixel. The packing is run lengths.

A stamp without a signature has two bytes for the width, two for the height, and then two bits per pixel. 0 is white and 1 is black.

## Open questions and notes

None recorded yet.

## Sources

- [recoil: `recoil.fu` line 8089](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8089)
- Date: <https://www.generation-msx.nl/software/radarsoft/dynamic-publisher/2585/>
- <https://marmsx.msxall.com/projetos/sketch/formats.php>
