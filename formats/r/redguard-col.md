---
id: redguard-col
name: "Redguard palette (COL)"
also_known_as: ["The Elder Scrolls Adventures: Redguard palette"]
kinds: ["raster"]
extensions: ["col"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1998"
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

# Redguard palette (COL)

The 256 colours of a level in the game Redguard. Textures and models hold only colour numbers, so the same model looks different with another file.

## How to recognise it

776 bytes long. The first number is 776, the second 0xB123, both 4 bytes with the low byte first.

## Versions and variants

None recorded yet.

## What opens it

None known.

## Documentation

- Redguard Preservation Docs, [COL Palette File Format](https://michidk.github.io/redguard-preservation/formats/COL.html)

## Samples



## Original software

- The Elder Scrolls Adventures: Redguard

## Related formats

- [Bethesda BSI texture](../b/bethesda-bsi-texture.md), textures of the game
- [Redguard font (FNT)](../r/redguard-font.md) and [GXA (Bethesda Softworks)](../g/gxa-bethesda-softworks.md)

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of the file, 776 |
| 4 | 4 | 0x0000B123 |
| 8 | 256 × 3 | the colours: red, green, blue, 0 to 255 |

The game changes the colours of a level before it uses them: it cuts each value to a multiple of 4 and makes colour 0 black.

## Open questions and notes

- One file of the game, `CLDTEST.COL`, is empty.
- This rests on one description. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_Adventures:_Redguard>
- [COL Palette File Format](https://michidk.github.io/redguard-preservation/formats/COL.html)
