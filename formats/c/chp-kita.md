---
id: chp-kita
name: "CHP!"
also_known_as: ["CH compressor for Picture!"]
kinds: ["raster"]
extensions: ["chp"]
mime_types: []
platforms: ["Windows"]
developers: ["KiTa laboratory"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# CHP!

A lossless picture format by a Japanese group called KiTa laboratory. The full name is "CH compressor for Picture!". It is meant for drawings and animation.

## How to recognise it

Begins with `CHP!`. The usual extension is `.chp`.

## Versions and variants

The library on the makers' page is version 0.01, for Windows.

## What opens it

| Program | What it does |
|---|---|
| the makers' library (Windows, closed) | reads and writes. Its page names Windows 95 to 2000 and Me |

No open reader was found.

## Documentation

- [Research and development page](http://archiv.sega-dc.de/_ch3/randd_e.html) of KiTa laboratory, in English: the header and the steps, but not the packed data

## Samples

None found yet.

## Original software

- [CHP! library 0.01](http://archiv.sega-dc.de/_ch3/chp01.zip) for Windows, with sample source
- [The makers' page](http://archiv.sega-dc.de/_ch3/randd_e.html) that offers it

None of them was opened for this page.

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

None recorded yet.

## Sources

- Date: [news of the makers](http://archiv.sega-dc.de/_ch3/main_e.html): the format was added on 27 August 2000
- <http://archiv.sega-dc.de/_ch3/randd_e.html>
- Extension: [TrID](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bitmap-chp.trid.xml), from two files
