---
id: magellan-imi
name: "Magellan map (IMI)"
also_known_as: []
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["imi"]
mime_types: []
platforms: ["GPS devices"]
developers: ["Magellan"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# Magellan map (IMI)

A vector map for GPS receivers by Magellan. It is an archive without compression that holds the layers of the map and its settings as separate files.

## How to recognise it

By the ending `.imi` and the word `MAGELLAN`, which stands after the table at the start and again at the end of the file. The first four bytes, the number of files, are repeated in the next four.

## Versions and variants

- Older devices such as the Meridian: big-endian numbers.
- Triton and later: little-endian numbers.
- Some maps from the web lack the end of the table.

## What opens it

| Program | What it does |
|---|---|
| pymagellan | named by the OpenStreetMap wiki as a tool that makes such maps; not looked at |

## Documentation

- [File archive](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan/Format/imi_archive) in the OpenStreetMap wiki
- [Layer](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan/Format/layer) in the same wiki: the files inside that hold points, lines and areas
- [Maps for Magellan devices](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan) in the same wiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Magellan raster map (RMP)](../m/magellan-rmp.md) and [Magellan BLX](../m/magellan-blx.md): other maps for Magellan devices

## Technical specification

From the OpenStreetMap wiki. The table at the start is 40 bytes long, plus 24 for each file.

| Part | Bytes | Content |
|---|---|---|
| Start | 8 | number of files, twice, 4 bytes each |
| Entry | 24 | name (8), zero (1), ending (3), zero (4), place in the archive (4), length (4) |
| End of the table | 32 | two bytes of check sum, `MAGELLAN`, 22 zero bytes |

The files follow. A file with an odd length gets one more zero byte. After the last one come `MAGELLAN` and a check sum.

The wiki's example is a map of France whose files 234 to 236 are `00lay9.lay`, `00map.ini` and `00poi.cfg`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [File archive](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan/Format/imi_archive)
- [Layer](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan/Format/layer)
- [Maps for Magellan devices](https://wiki.openstreetmap.org/wiki/OSM_Map_On_Magellan)
