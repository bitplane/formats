---
id: tzar-rle
name: "Tzar RLE image"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rle"]
mime_types: []
platforms: ["Windows"]
developers: ["Haemimont Games"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# Tzar RLE image

Pictures with transparent parts from the strategy game Tzar: The Burden of the Crown by Haemimont Games. The pixels are 8-bit with a palette, or 16-bit. Each row stores only its visible pixels.

## How to recognise it

The file starts with a space and `elr` (hexadecimal 20 65 6C 72). `RLE` and a zero byte follow at offset 16.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Type 1 | 8-bit pixels with a palette | Tzar RLE Tool |
| Types 3 and 7 | 16-bit pixels; the tool treats both the same way | Tzar RLE Tool |

## What opens it

| Program | What it does |
|---|---|
| Tzar RLE Tool | converts the pictures; it skips those higher than 300 rows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tzar RLE Tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Tzar/Tzar%20RLE%20Tool/tzar_rle_tool.py): the header, the types and the palette.
- [ReverseBox's unpacker](https://github.com/bartlomiejduda/ReverseBox/blob/1eba098d20121dfad54e1f53d3cb6303903ee9cf/reversebox/compression/compression_rle_tzar.py): the table of rows and the packing, by the same author.
- [Tzar RLE in the RE wiki](https://rewiki.miraheze.org/wiki/Tzar:_The_Burden_of_the_Crown_RLE) (not checked: the site refuses automated readers).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Neversoft RLE image](../n/neversoft-rle.md) uses the same ending for another game format.

## Technical specification

All numbers have the low byte first.

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 4 | space, `elr` |
| 4 | 12 | three numbers, meaning not known |
| 16 | 4 | `RLE`, zero |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 2 | type: 1 = 8-bit, 3 and 7 = 16-bit |
| 26 | 4 | size of the packed data |
| 30 | 4 | number of colours in the palette |
| 34 | 4 | meaning not known |
| 38 | 4 for each colour | palette, if the number isn't 0: blue, green, red, unused |

The packed data follows the palette. It begins with one 4-byte number for each row: where the row starts, counted from the start of the packed data.

A row is a series of pairs. The first byte of a pair is a number of transparent pixels, which aren't stored. The second byte is a number of visible pixels, and that many pixels follow, 1 or 2 bytes each. Nothing is added to either number. The row ends when its pixels reach the width.

In a 16-bit pixel the lowest 5 bits are blue, the next 5 green and the next 5 red. The top bit isn't used by the reader.

## Open questions and notes

- The tool fills transparent places with the number 6F (hexadecimal) and later makes that value transparent. The file itself doesn't contain this mark. In 8-bit pictures a visible pixel with colour 6F would also become transparent there.
- What separates type 3 from type 7 isn't known.
- The two readers have the same author. A search of public code found no other.

## Sources

- Date: [the game in Wikipedia](https://en.wikipedia.org/wiki/Tzar:_The_Burden_of_the_Crown), January 2000 in Europe.
- [Tzar RLE Tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Tzar/Tzar%20RLE%20Tool/tzar_rle_tool.py)
- [ReverseBox's unpacker](https://github.com/bartlomiejduda/ReverseBox/blob/1eba098d20121dfad54e1f53d3cb6303903ee9cf/reversebox/compression/compression_rle_tzar.py)
- [Tzar RLE in the RE wiki](https://rewiki.miraheze.org/wiki/Tzar:_The_Burden_of_the_Crown_RLE)
