---
id: cia-world-data-bank-cbd
name: "CIA World Data Bank II, compressed (CBD)"
also_known_as: ["Compressed Binary Data", "MapBrowser map data"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["cbd"]
mime_types: []
platforms: []
developers: ["Brian Reid, Digital Equipment Corporation (Decwrl)"]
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

# CIA World Data Bank II, compressed (CBD)

Outlines of coasts, rivers and borders of the whole world. The CIA's World Data Bank II was a set of text files with 5.7 million short lines, about 130 megabytes. Brian Reid packed it into these files of about 15 megabytes, where most steps from point to point take only two bytes.

## How to recognise it

- The first four bytes are the number 20770002 hex: `02 00 77 20` in little-endian files, `20 77 00 02` in big-endian ones

## Versions and variants

- One folder for each continent: North America, South America, Europe, Africa, Asia
- In each folder one file for each kind: **cil** (coasts, islands and lakes), **riv** (rivers), **bdy** (borders between countries), **pby** (borders inside countries)

## What opens it

| Program | What it does |
|---|---|
| [PyX](https://github.com/pyx-project/pyx) | Python library for graphs; draws little-endian files with its data class `cbdfile` |
| [cbd2zebra](https://github.com/NCAR/zebra) | a small C program in the weather display Zebra of NCAR; turns both byte orders into a text format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [cbd2zebra.c](https://github.com/NCAR/zebra/blob/1f9f2e7cf99db82cab840536245e90a9ac95bdff/src/maputil/cbd2zebra.c), with a description of the data
- [data.py](https://github.com/pyx-project/pyx/blob/341f23d623c2e9e20db44646c905ef78a8ec84ca/pyx/graph/data.py), PyX's reader

## Samples

None recorded yet.

## Original software

- [Dave Pape's page on the World Data Bank](https://web.archive.org/web/20010506131213/http://www.evl.uic.edu:80/pape/data/WDB/), saved in 2001. It has the data as text, and says that a packed binary form was at `gatekeeper.dec.com/pub/graphics/data/cia-wdb`. Whether that was this form is not known

In December 2026 archive.org was searched for a copy of that server with the data, without a result.

## Related formats

- [DTED](../d/dted.md), [Vector Product Format](../v/vector-product-format.md) and [USGS Digital Line Graph](../u/usgs-digital-line-graph.md) are other map data of American offices

## Technical specification

Two readers agree on this layout. The byte order follows the first number. All places are in seconds of arc: degrees × 3600, north and east positive.

**Header, 40 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 20770002 hex |
| 4 | 4 | offset of the dictionary |
| 8 | 4 | number of segments |
| 12 | 4 | size of the dictionary in bytes |
| 16 | 4 | size of the largest segment's strokes, divided by 2 |
| 20 | 20 | unused |

**Dictionary**, 28 bytes for each segment

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the segment |
| 4 | 16 | largest latitude, smallest latitude, largest longitude, smallest longitude |
| 20 | 4 | offset of the segment |
| 24 | 2 | size of its strokes in bytes |
| 26 | 2 | rank |

**Segment:** longitude and latitude of the first point (4 bytes each), the number of the segment (4), the number of strokes (2), 2 unused bytes, then the strokes. Each stroke is the step from one point to the next.

A stroke begins with a 2-byte number. If its bit 14 (4000 hex) is set, it is the whole stroke:

- the low byte is the step in latitude, −128 to 127
- the high byte is the step in longitude. If its highest bit is set, it is the value minus 256 (−64 to −1), otherwise the value minus 64 (0 to 63)

If bit 14 is clear, the stroke has 8 bytes: the high half of the longitude step, its low half, the high half of the latitude step and its low half, each a 2-byte number in the byte order of the file. Together they are two signed 4-byte numbers. In a negative longitude step bit 14 of the high half was cleared to make the flag; a reader sets it again.

A segment with n strokes has n + 1 points.

**Rank** says what a segment shows:

| File | Ranks |
|---|---|
| bdy | 1 fixed border, 2 indefinite or in dispute, 3 other line of separation |
| cil | 1 coasts, islands and lakes for every map, 2 to 4 less and less important ones, 6 and 7 lakes that dry out, 8 reefs, 9 and 10 salt pans, 13 and 14 ice shelves, 15 glaciers |
| riv | 1 permanent major rivers, 2 to 4 smaller ones, 5 rivers drawn with two lines, 6 to 8 rivers that dry out, 10 and 11 canals, 12 canals for watering |
| pby | 1 states and provinces, North America only |

## Open questions and notes

- Zebra's program also has a line that would set bit 14 again in the latitude. It never takes effect, and PyX has nothing of the kind
- PyX adds 360° to negative longitudes in segments that cross the line of 180°, so that they don't jump over the map
- TrID calls the files "MapBrowser / MapWriter vector map data". Nothing else was found about these programs
- The text files of the World Data Bank itself aren't described here

## Sources

- Date: no source
- History, sizes and ranks: the comment in [cbd2zebra.c](https://github.com/NCAR/zebra/blob/1f9f2e7cf99db82cab840536245e90a9ac95bdff/src/maputil/cbd2zebra.c)
- The names MapBrowser and MapWriter: [TrID](https://mark0.net/soft-trid-deflist-c.html)
- [data.py](https://github.com/pyx-project/pyx/blob/341f23d623c2e9e20db44646c905ef78a8ec84ca/pyx/graph/data.py)
