---
id: amazfit-bip-resource
name: "Amazfit Bip resource file"
also_known_as: ["HMRES", "Huami resource file"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["res"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Huami"]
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
needs: ["date", "samples", "official document", "reverse engineering"]
---

# Amazfit Bip resource file

All small pictures of the Amazfit Bip, a watch with a colour screen: digits, icons and texts. The file is a part of the firmware.

## How to recognise it

`HMRES` at the start.

## Versions and variants

- A version number is at 5. Which ones exist isn't known here

## What opens it

| Program | What it does |
|---|---|
| - [res2img.py](https://github.com/amazfitbip/tools) | takes the pictures out as PNG and makes a new file from them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [res2img.py](https://github.com/amazfitbip/tools/blob/1e8971cea96228697b4ec1a2bda2ea87653bf27a/res2img.py): code of reader and writer

## Samples

None recorded yet.

## Original software

Comes with the firmware of the watch.

## Related formats

- [BMP](../b/bmp.md), which has nothing to do with it, although each picture begins with `BM`

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 5 | `HMRES` |
| 5 | 1 | version |
| 6 | 10 | 0xFF |
| 16 | 4 | number of pictures n |
| 20 | n × 4 | place of each picture, counted from the end of this table (20 + 4n) |

A picture:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `BM`, 0x64, 0 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | bytes in a row |
| 10 | 2 | bits for each pixel |
| 12 | 2 | number of colours c |
| 14 | 2 | 1 if the first colour is transparent |
| 16 | c × 4 | colours: red, green, blue, 0 |
| 16 + 4c | | the rows, from the top |

A row has width × bits / 8 bytes, rounded up. The pixels lie in the bytes as in a PNG with a palette: the first pixel is in the highest bits. A pixel is a number of the colour list.

The screen has 8 colours: black, white, red, green, blue, yellow, magenta and cyan.

## Open questions and notes

- The reader uses only the low byte of width, height, bytes in a row, bits and number of colours, and it doesn't use the bytes in a row to read. The writer always writes 0 for the high bytes.
- To mark a transparent picture, the tool writes the colour 254, 254, 0 to the PNG in place of the first colour, and turns it to 255, 255, 0 on the way back.
- The end of a picture is taken from the place of the next one. For the last picture the code looks behind the table, which looks like a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [res2img.py](https://github.com/amazfitbip/tools/blob/1e8971cea96228697b4ec1a2bda2ea87653bf27a/res2img.py)
