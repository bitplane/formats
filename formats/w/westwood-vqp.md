---
id: westwood-vqp
name: "Westwood VQP colour tables"
also_known_as: ["VQ Palette"]
kinds: ["raster"]
extensions: ["vqp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Westwood VQP colour tables

A helper file for the films of Command & Conquer: Red Alert. With it the game could stretch a film from 320 to 640 pixels and put a fitting colour of the palette between two neighbours.

## How to recognise it

No signature. The size is 4 + 32,896 × the number at the start. The file has the name of a `.VQA` film.

## Versions and variants

None recorded yet.

## What opens it

None known.

## Documentation

- Iron Curtain, [Binary codecs](https://iron-curtain-engine.github.io/iron-curtain-design-docs/formats/binary-codecs.html), section on VQP, after the source code of Red Alert

## Samples



## Original software

- Command & Conquer: Red Alert

## Related formats

- [Westwood VQA](../w/westwood-vqa.md), the films

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | number of tables, low byte first |
| 4 | 32,896 each | the tables |

A table answers the question: which colour number lies between colour a and colour b? It would have 256 × 256 entries of a byte. As the order of a and b doesn't matter, only half is stored: row y (0 to 255) has the entries for x = 0 to y, so y + 1 bytes. The entry for a > b is byte a × (a + 1) / 2 + b of the table.

To stretch a row, the game puts a pixel between each two neighbours and takes its colour from the table. The film has one table for each change of the palette.

## Open questions and notes

- This rests on one description. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert>
- [Binary codecs](https://iron-curtain-engine.github.io/iron-curtain-design-docs/formats/binary-codecs.html)
