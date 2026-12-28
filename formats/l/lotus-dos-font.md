---
id: lotus-dos-font
name: "Lotus raster and vector font (LRF, LVF)"
also_known_as: []
kinds: ["font"]
extensions: ["lrf", "lvf"]
mime_types: []
platforms: ["DOS"]
developers: ["Lotus"]
first_released: "<=2018"
date_basis: "sourced limit: the year of [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lrf-font.trid.xml), long after the programs"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# Lotus raster and vector font (LRF, LVF)

Fonts of old DOS programs by Lotus. LRF files hold bitmap characters, LVF files characters drawn with lines.

## How to recognise it

Both begin with `LOTUS FONT`, followed by these bytes:

| Kind | Bytes |
|---|---|
| raster font, `.lrf` | `01 00 01 00 4F 00 03 00` |
| vector font, `.lvf` | `01 00 01 00 4F 00` |

Names other tools give them: `Lotus Raster Font` and `Lotus Vector Font` (TrID).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DOS programs by Lotus | use them; TrID does not say which programs |

## Documentation

- [TrID's definition of the raster font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lrf-font.trid.xml), made from 61 files
- [TrID's definition of the vector font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lvf-font.trid.xml), made from 13 files

## Samples

None recorded yet.

## Original software

Which programs came with these fonts was not found.

## Related formats

- [Lotus Impress and Wysiwyg font](../l/lotus-impress-font.md): fonts for 1-2-3

## Technical specification

No description was found.

## Open questions and notes

None recorded yet.

## Sources

- [TrID: raster font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lrf-font.trid.xml)
- [TrID: vector font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lvf-font.trid.xml)
