---
id: wilcom-dgt-icon
name: "Wilcom DGT and DGF design icon"
also_known_as: ["DGT", "DGF"]
kinds: ["raster"]
extensions: ["dgt", "dgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Wilcom"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Wilcom DGT and DGF design icon

A small picture of an embroidery design. Wilcom's software writes it beside a stitch file, because the stitch formats of Tajima have no room for a picture: `.dgt` beside [Tajima DST](../t/tajima-dst-embroidery.md) and `.dgf` beside [Tajima TBF](../t/tajima-tbf-embroidery.md). Wilcom calls both "design icon bitmap".

## How to recognise it

All ten sample files, five of each ending, are 9,358 bytes long. No mark is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Wilcom Embroidery Web API](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/) | gives it along with DST and TBF |
| [Konvertor](https://www.logipole.com/formats-g-en.htm) | reads `.dgt`, as "Embroidery thumb" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom's Web API guide](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/): names both, no layout

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): five `.dgt` and five `.dgf` files

## Original software

- Wilcom EmbroideryStudio

## Related formats

- [Tajima TBF](../t/tajima-tbf-embroidery.md): the page lists the other files that go with a design
- [Bernina WCN](../b/bernina-wcn-thumbnail.md): another preview in a file of its own

## Technical specification

No description of the layout was found. The fixed size points to a picture that is not packed and always has the same width, height and number of colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: not found
- [Wilcom's Web API guide](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/)
- [Konvertor: image formats](https://www.logipole.com/formats-g-en.htm)
- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e): sizes of the files
