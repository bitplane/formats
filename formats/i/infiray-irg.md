---
id: infiray-irg
name: "InfiRay thermal image (IRG)"
also_known_as: ["IRG"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["irg"]
mime_types: []
platforms: ["digital cameras"]
developers: ["InfiRay"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# InfiRay thermal image (IRG)

Raw pictures of thermal cameras by InfiRay, such as the C200 and P200 series. A file has a picture for the eye, a table of temperatures and, from some cameras, a photo by an ordinary camera.

## How to recognise it

| Start | Camera |
|---|---|
| `CA AC` | C200 series, also a drone by Autel Robotics |
| `BA AB` | others |
| `04 A0` | P200 |

In the first two, the header ends with `AC CA`. TrID has definitions for files that begin `CA AC` (from 16 files) and `B0 0B` (from 11 files), both with `AC CA` at 126.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [infiray_irg](https://github.com/jaseg/infiray_irg) | Python library that reads all three parts |
| [irgview](https://github.com/andreamerello/irgview) | viewer |

## Documentation

- [infiray_irg, `README.md`](https://github.com/jaseg/infiray_irg/blob/eb0f779403665012b3b29eb3b849cdc4a6d84ae1/README.md)
- [infiray_irg, `infiray_irg.py`](https://github.com/jaseg/infiray_irg/blob/eb0f779403665012b3b29eb3b849cdc4a6d84ae1/src/infiray_irg.py): the reader
- TrID: [files with `CA AC`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/irg-caac.trid.xml) and [files with `B0 0B`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/irg-b00b.trid.xml)

## Samples

- [`example.irg`](https://github.com/jaseg/infiray_irg/blob/eb0f779403665012b3b29eb3b849cdc4a6d84ae1/example.irg)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | mark |
| 2 | 2 | length of the header |
| 4 | 4 | length of the first picture |
| 8 | 2 | height |
| 10 | 2 | width |

Three parts follow the header:

1. a picture with one byte for each pixel, from 0 for the coldest to 255 for the hottest
2. the temperatures, 2 bytes for each pixel, in steps of 1/16 kelvin on the C200 series and 1/10 kelvin on others
3. on some cameras a JPEG photo

## Open questions and notes

- The phone camera P2 Pro of the same maker stores its data inside JPEG files. That is another format.

## Sources

- Date: no source
- [infiray_irg, `README.md`](https://github.com/jaseg/infiray_irg/blob/eb0f779403665012b3b29eb3b849cdc4a6d84ae1/README.md)
- [infiray_irg, `infiray_irg.py`](https://github.com/jaseg/infiray_irg/blob/eb0f779403665012b3b29eb3b849cdc4a6d84ae1/src/infiray_irg.py)
- [files with `CA AC`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/irg-caac.trid.xml)
- [files with `B0 0B`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/irg-b00b.trid.xml)
