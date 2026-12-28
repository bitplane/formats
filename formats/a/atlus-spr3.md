---
id: atlus-spr3
name: "Atlus SPR3 sprite file"
also_known_as: ["SPR3"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["spr3"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Atlus"]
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
needs: ["date", "samples", "documentation"]
---

# Atlus SPR3 sprite file

A file with the pictures and sprites of Atlus games for the Nintendo 3DS, for example the Persona Q games. The pictures inside are whole files in the console's normal texture format.

## How to recognise it

The four characters `SPR3` at 08h.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Spr3.cs) | reads and writes the textures, not the sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2: Spr3.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Spr3.cs): the header and the two tables

## Samples

None recorded yet.

## Original software

- [Persona Q2: New Cinema Labyrinth](https://archive.org/details/persona-q-2-new-cinema-labyrinth-usa_20210524), for the Nintendo 3DS

It was not opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the textures inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Content |
|---|---|---|
| 00h | 8 | two numbers, always the same |
| 08h | 4 | `SPR3` |
| 0Ch | 4 | size of the header |
| 10h | 4 | meaning not known |
| 14h | 2 | number of textures |
| 16h | 2 | number of sprites |
| 18h | 4 | offset of the table of textures |
| 1Ch | 4 | offset of the table of sprites |

An entry in both tables has 8 bytes: 0 and an offset. At the offset of a texture starts a complete CTPK file. A sprite has a record of 128 bytes, which the reader only copies, so its fields aren't known.

## Open questions and notes

No other reader was found among the tools checked for this collection. "Sprite" for the second table is a guess from the name of the format; the source calls them entries.

## Sources

- Date: no source
- [Kuriimu2: Spr3.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/N3DS/Image/Spr3.cs)
