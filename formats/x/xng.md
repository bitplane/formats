---
id: xng
name: "XNG"
also_known_as: []
kinds: ["raster"]
extensions: ["xng"]
mime_types: []
platforms: []
developers: ["Jasper St. Pierre"]
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: "XNG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# XNG

A moving picture made of an [SVG](../s/scalable-vector-graphics.md) file with a [JPEG](../j/jpeg.md) picture for each frame. Jasper St. Pierre proposed it in October 2014 as a better GIF that works in every web browser.

## How to recognise it

An SVG file with the extension `.xng`.

## Versions and variants

None recorded. It was only shown as an idea, with three examples.

## What opens it

| Program | What it does |
|---|---|
| web browsers (it is SVG) | show it; the author tested Firefox and Chrome |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [XNG announcement](http://blog.mecheye.net/2014/10/xng-gifs-but-better-and-also-magical/)

## Samples

None recorded yet.

## Original software

None; the author wrote the examples by hand.

## Related formats

- [SVG](../s/scalable-vector-graphics.md)
- [JPEG](../j/jpeg.md)
- [APNG](../a/apng.md): another way to do moving pictures

## Technical specification

The JPEG pictures are inside the text of the SVG file, written as base64. No JavaScript is needed. The announcement gives no full description.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XNG), CC0
- <http://blog.mecheye.net/2014/10/xng-gifs-but-better-and-also-magical/>
