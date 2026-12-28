---
id: delorme-draw-an1
name: "DeLorme drawing layer"
also_known_as: ["Street Atlas USA Draw", "Topo USA draw layer", "an1"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["an1"]
mime_types: []
platforms: ["Windows"]
developers: ["DeLorme"]
first_released: "<=2005"
date_basis: "sourced limit: the first year in the copyright line of GPSBabel's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# DeLorme drawing layer

Drawing layers of DeLorme's map programs Street Atlas USA and Topo USA. A layer holds what the user draws over the map: symbols, texts, circles, notes, pictures, lines, and the user's own roads or trails. All positions are places on the Earth.

## How to recognise it

The file starts with the bytes `25 2D`, the number 11557. The next 16-bit number says what kind of layer it is:

| Number | Layer |
|---|---|
| 0 | drawing |
| 1 | road |
| 2 | trail |
| 3 | waypoint |
| 4 | track |

GPSBabel writes this start but doesn't test it when it reads.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GPSBabel 1.6.0 (any, open source) | reads and writes points and lines; it doesn't draw them. The format was taken out of later versions |

## Documentation

- [an1.cc in GPSBabel](https://github.com/GPSBabel/gpsbabel/blob/533ba0bcefdd43ddca1e7889fdba5b19b46e19df/an1.cc), the open source reader and writer, 2005 to 2014, by Ron Parker and Robert Lipe. The layout below comes from it
- [an1sym.h in GPSBabel](https://github.com/GPSBabel/gpsbabel/blob/533ba0bcefdd43ddca1e7889fdba5b19b46e19df/an1sym.h), the names and numbers of DeLorme's symbols
- [GPSBabel's help for .an1](https://www.gpsbabel.org/htmldoc-1.6.0/fmt_an1.html)
- [The change that took the format out](https://github.com/GPSBabel/gpsbabel/commit/3cad550413c56896c88eae540a22d0bb00008607)
- [DeLorme](https://en.wikipedia.org/wiki/DeLorme) on Wikipedia
- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf) (PDF): the program keeps draw files in `C:\DeLorme Docs\Draw` with names such as `DrawLayer#.an1`, with a number for the `#`

## Samples

None recorded yet.

## Original software

- [Street Atlas USA 2005](https://archive.org/details/delorme-street-atlas-usa-2005-program-data-disc-earthmate-gps) at archive.org
- [Topo USA 4.0](https://archive.org/details/topo-usa-4) (2002)

Neither was opened for this page.

## Related formats

- [DeLorme map file](../d/delorme-map-file.md): a map with its drawing layers
- [DeLorme symbol set](../d/delorme-symbol-set.md): the symbols to put on such a layer
- [GPS Exchange Format](../g/gpx.md): an open format for points and tracks; GPSBabel converts between the two
- [Garmin MapSource GDB and MPS](../g/garmin-mapsource.md): maps and tracks of another maker

## Technical specification

All numbers are little-endian. After the four bytes of the header come three parts: symbols, points, lines.

A coordinate is a 32-bit number *n*. The angle in degrees is (0x80000000 − *n*) / 0x800000, taken as a signed 32-bit number before the division. The longitude is stored with its sign turned round.

**Symbols.** A 32-bit count, then the records. The first two bytes of a record tell its kind:

| Start | Record |
|---|---|
| `BM` | a whole Windows bitmap |
| `IL` | 26 more bytes that the reader skips |
| other | a symbol: hotspot x and y and an unknown number (32 bits each), a GUID of 16 bytes, one byte with the length of the name, the name |

Only the records of the last kind are counted.

**Points.** A 16-bit number (GPSBabel writes 2), a 32-bit count, then for each point:

| Size | Field |
|---|---|
| 2 | GPSBabel writes 1 |
| 4 | unknown |
| 4, 4 | longitude, latitude |
| 2 | kind: 1 symbol, 4 text, 5 circle, 6 map note, 18 picture |
| 4, 4 | height, width |
| 2, 2 | unknown |
| 2 | serial number |
| 2 | unknown |
| 1, 1 | zoom at which it was made, zoom from which it shows |
| 2 | unknown |
| 8 | radius of the circle in kilometres, a floating point number |
| 2, *n* | length and text |
| 2, *n* | length and name of the font. For a picture the length covers more: first the font name with its zero byte, then a 16-bit length and the picture's file name |
| 16 | GUID of the symbol |
| 9 × 4 | font colour, font style, font size, outline weight, outline colour, outline flags, fill colour, unknown, fill flags |

Since Street Atlas USA 2006 and Topo USA 6.0 the text can hold more after its zero byte: a 16-bit unknown number, a web address and a comment, each with a 16-bit length, and the times when the point was made and changed.

**Lines.** A 16-bit number (GPSBabel writes 2), a 32-bit count, then for each line:

| Size | Field |
|---|---|
| 4 | type of road |
| 2 | serial number |
| 4, 2 | unknown |
| 2 | kind: 2 drawing, 14 road, 15 trail, 16 track |
| 4 | unknown |
| 2, *n* | length and name |
| 2 | line weight |
| 4, 4, 4, 4 | line style, line colour, opacity, fill colour of a polygon |
| 4, 4, 2 | unknown |
| 4 | count of points |

Each point of a line has 16 bytes: a 16-bit number (GPSBabel writes 1), 32 unknown bits, longitude, latitude and 16 unknown bits. A line colour is a number of three bytes, with blue in the highest, then green, then red.

GPSBabel keeps the unknown fields when it copies a layer, so they are known in place but not in meaning. The meaning of the styles and flags is open too.

## Open questions and notes

None recorded yet.

## Sources

- Date: [GPSBabel's reader](https://github.com/GPSBabel/gpsbabel/blob/533ba0bcefdd43ddca1e7889fdba5b19b46e19df/an1.cc), whose copyright line starts in 2005. Street Atlas USA itself was first sold [in 1991](https://en.wikipedia.org/wiki/DeLorme)
- [an1sym.h in GPSBabel](https://github.com/GPSBabel/gpsbabel/blob/533ba0bcefdd43ddca1e7889fdba5b19b46e19df/an1sym.h)
- [GPSBabel's help for .an1](https://www.gpsbabel.org/htmldoc-1.6.0/fmt_an1.html)
- [The change that took the format out](https://github.com/GPSBabel/gpsbabel/commit/3cad550413c56896c88eae540a22d0bb00008607)
- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf)
