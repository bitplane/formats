---
id: graphicsgale-gal
name: "GraphicsGale GAL"
also_known_as: []
kinds: ["animation"]
extensions: ["gal"]
mime_types: []
platforms: ["Windows"]
developers: ["Humanbalance"]
first_released: "~2001"
date_basis: "unsourced estimate"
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

# GraphicsGale GAL

GAL is the format of GraphicsGale, a Windows program for drawing and animating pixel art. It keeps the layers and frames.

## How to recognise it

Extension `.gal`. Files begin with an 8-byte signature; its text was not found in the documentation.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [OpenGaleFile](https://github.com/skarik/opengalefile) | library that reads the format |
| a DLL by the makers | reads the format; 32-bit Windows only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenGaleFile](https://github.com/skarik/opengalefile): describes the layout

## Samples

None recorded yet.

## Original software

- [GraphicsGale](https://graphicsgale.com/us/), Windows; free since 2017; writes the format

## Related formats

None recorded yet.

## Technical specification

From OpenGaleFile: an 8-byte signature, then parts that are packed with gzip, each with its length in front (4 bytes). The first part is an XML text about the picture, its colours, frames and layers. The pixels are in the others.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/skarik/opengalefile/>
- [OpenGaleFile](https://github.com/skarik/opengalefile)
- [GraphicsGale](https://graphicsgale.com/us/)
