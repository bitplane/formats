---
id: page-maker-nemesis
name: "Page-Maker page (Nemesis)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["MSX"]
developers: ["Nemesis"]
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
needs: ["date", "samples", "original software"]
---

# Page-Maker page (Nemesis)

Pages from Page-Maker, a program by the Brazilian company Nemesis for making posters and small newspapers in black and white on MSX computers. It has nothing to do with Aldus PageMaker.

## How to recognise it

The extension is `.pm` with one more character for the part of the page. No signature is known.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [MSX Sketch Tools - Publisher](https://marmsx.msxall.com/projetos/sketch/english.php) (Java, source available) | supports the page files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MarMSX: MSX graphic editors and their formats](https://marmsx.msxall.com/projetos/sketch/formats.php)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [MSX Graphos III](../m/msx-graphos-iii.md): Page-Maker uses its shapes, layouts, screens and alphabets
- [MSX2 Dynamic Publisher](../m/msx2-dynamic-publisher.md): works in a similar way

## Technical specification

A page has 512 × 768 pixels in black and white. Each `.pm` file is a strip of 512 × 192 pixels, so four of them make a page. A strip consists of four pattern tables of the MSX screen mode 2, one bit for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- <https://marmsx.msxall.com/projetos/sketch/formats.php>
- Date: no source
