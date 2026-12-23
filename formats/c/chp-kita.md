---
id: chp-kita
name: "CHP!"
also_known_as: ["CH compressor for Picture!"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["KiTa laboratory"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "specification", "reverse engineering"]
---

# CHP!

A lossless picture format by a Japanese group called KiTa laboratory. The full name is "CH compressor for Picture!". It is meant for drawings and animation.

## How to recognise it

Begins with `CHP!`.

## Versions and variants

The library on the makers' page is version 0.01, for Windows.

## What opens it

No open reader was found.

## Documentation

- [Research and development page](http://archiv.sega-dc.de/_ch3/randd_e.html) of KiTa laboratory, in English: the header and the steps, but not the packed data

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [KIFF](../k/kiff.md) and [FVQC](../f/fvqc.md): lossy formats by the same group

## Technical specification

From the makers' page. It doesn't say which byte comes first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | `CHP!` |
| 4 | 2 | offset of the picture data |
| 6 | 1 | size of a block |
| 7 | 1 | bits per pixel: 1, 4, 8, 16, 24 or 32 |
| 8 | 2 | width |
| 10 | 2 | height |

The picture is cut into small blocks. The program looks for blocks that are alike and moves the data so that it packs well. Then it packs with run lengths and a Huffman code.

## Open questions and notes

- The page offers a library with sample source. It was not downloaded.

## Sources

- Date: no source
- <http://archiv.sega-dc.de/_ch3/randd_e.html>
