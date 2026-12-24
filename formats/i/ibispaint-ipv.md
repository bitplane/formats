---
id: ibispaint-ipv
name: "ibisPaint artwork"
also_known_as: ["IPV"]
kinds: ["raster"]
extensions: [".ipv"]
mime_types: []
platforms: ["iOS", "Android", "Windows", "macOS"]
developers: ["ibis inc."]
first_released: "2011"
date_basis: "release of ibis Paint; the file may be newer"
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

# ibisPaint artwork

Files of the drawing program ibisPaint. A file keeps the layers and also the steps of the drawing, so that the program can replay it as a film.

## How to recognise it

The file starts with the record header `01 00 01 00`, then the length of the first record as a 32-bit big-endian number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ibisPaint | makes and opens the files |
| ipv-editor (GGgoBRO) | takes out layers and previews, adds pictures as layers |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reader's notes on the layout](https://github.com/GGgoBRO/Ibis-.ipv-editor/blob/899f148052d3f4e507bd2a0cafcac614af9d625a/IPV_FORMAT.md) and [the code](https://github.com/GGgoBRO/Ibis-.ipv-editor/blob/899f148052d3f4e507bd2a0cafcac614af9d625a/ipv-core.js), from two files of ibisPaint X 13.1.12 for Android
- [ibisPaint tutorials](https://ibispaint.com/lecture/index.jsp), with one on saving an artwork as IPV
- [Wikipedia: ibis Paint](https://en.wikipedia.org/wiki/Ibis_Paint)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the notes and code of a reader, tested on two files of one version. All numbers are big-endian. Times are 64-bit floating point seconds since 1970. A text is a 16-bit length and UTF-8 bytes.

**Records.** The file is a plain list of records:

| Size | Contents |
|---|---|
| 1 | kind |
| 1 | 0 |
| 1 | type |
| 1 | subtype |
| 4 | length n of the data |
| n | data |
| 4 | −(n + 8), signed, so that a reader can go backwards |

Records can also lie inside the data of others.

| Kind, type | Data |
|---|---|
| 1, 1 | first record: time, width and height at creation (32 bits each), project name, one 0 byte |
| 1, 2 | start of a session: 32-bit number, time, program name, version, device, 32 more bytes |
| 1, 3 | end of a session: time, seconds drawn so far (floating point) |
| 2, x and 3, x | history: strokes, tool changes, layer changes |
| 1, 5 | a layer picture |
| 1, 6 | last record: the final list of layers |

To show the picture, use only the 1, 5 records and the last record.

**Last record (1, 6).** In this order: 32-bit number 527 (hex); project name; title; 16 zero bytes; three times (made, saved, saved); 64-bit seconds of work; 16-bit 0; width and height now (32 bits each); a text; 8 zero bytes; 16-bit number of layers with a picture; 32-bit number of layer records; the layer records; then about 700 bytes of settings. The layers run from bottom to top. The paper comes last.

**Layer record (3, 4; subtype 2, or 3 when it has a name)**

| Size | Contents |
|---|---|
| 4 | layer number; −1 is the paper |
| 1 | flags; bit 0 = visible |
| 4 | opacity, 0 to 1, floating point |
| 4 | blend mode; 0 = normal |
| 4 | −1 |
| 4 | not known, mostly 80000000 (hex) |
| 2 + n | name |
| 4, 4 | −1 and 0 |
| 4 | number of the folder that holds the layer; −5 = none |
| 4, 4, 4 | 0, 80000000 (hex), −1 |

A folder is a layer record without a picture record.

**Layer picture (1, 5).** Time; layer number (32 bits, −1 for the whole picture); 32-bit kind (1 = layer, 0 = preview); 16-bit number; 32-bit length; data. The preview is a normal PNG. An empty layer has length 0. The others hold an RPNG block:

| Size | Contents |
|---|---|
| 4 | `RPNG` |
| 4 | 45, the length of the header |
| 4 | 0 |
| 1 | flag |
| 4 × 11 | canvas width and height; width and height of the used box; left edge of the box; distance of the box from the bottom of the canvas; width and height of the PNG; number of filler pixels; not known; length of the run list in bytes |
| | run list: pairs of 16-bit numbers, gap and run |
| 4 | length of the PNG |
| | PNG, 8-bit RGBA |

The run list describes the box as one long line of pixels, from the bottom row to the top row, left to right. Skip "gap" pixels, which are empty, then fill "run" pixels, and so on. A run may go on into the next row. Runs or gaps over 65535 are split in two pairs with a 0 in one half.

The PNG holds only the filled pixels, in that order. Its rows are also stored from bottom to top: the first pixels are in its last row. The filler pixels are at the end of the last used row, which is the top row of the PNG. The colours aren't multiplied by the opacity of the pixel.

## Open questions and notes

The history also holds the pictures that a user placed on the canvas, as PNG. The notes describe more record types; many fields in them are still unknown, also the numbers of most blend modes.

## Sources

- [Reader's notes on the layout](https://github.com/GGgoBRO/Ibis-.ipv-editor/blob/899f148052d3f4e507bd2a0cafcac614af9d625a/IPV_FORMAT.md)
- [the code](https://github.com/GGgoBRO/Ibis-.ipv-editor/blob/899f148052d3f4e507bd2a0cafcac614af9d625a/ipv-core.js)
- [ibisPaint tutorials](https://ibispaint.com/lecture/index.jsp)
- [Wikipedia: ibis Paint](https://en.wikipedia.org/wiki/Ibis_Paint)
