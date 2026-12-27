---
id: kiff
name: "KIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["kif", "kiff"]
mime_types: []
platforms: ["Windows", "Windows CE"]
developers: ["KiTa laboratory"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "KIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# KIFF

KIFF (Kt Interchange File Format) is a lossy picture format by a Japanese group called KiTa laboratory. Its web page says it works in the same way as [JPEG](../j/jpeg.md) and makes files about half the size.

## How to recognise it

KIFF files begin with the ASCII signature "`KIFF`".

## Versions and variants

The makers' page has version 0.08 for Windows and 0.07 for Windows CE. Whether the files differ is not known.

## What opens it

| Program | What it does |
|---|---|
| the makers' library (Windows, closed) | reads and writes. Its page names Windows 95 to 2000 and Me |
| the makers' library (Windows CE, closed) | reads |

No open reader was found.

## Documentation

- [Research and development page](http://archiv.sega-dc.de/_ch3/randd_e.html) of KiTa laboratory, in English: has the header and the steps of the compression, but not the code tables. It offers a library with sample source, free to use.

## Samples

None recorded yet.

## Original software

- [KIFF library 0.08](http://archiv.sega-dc.de/_ch3/kif86_08.zip) for Windows, with sample source
- [KIFF library 0.07](http://archiv.sega-dc.de/_ch3/kifce_07.zip) for Windows CE
- [The makers' page](http://archiv.sega-dc.de/_ch3/randd_e.html) that offers them

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the same method in outline
- [CHP!](../c/chp-kita.md) and [FVQC](../f/fvqc.md): by the same group

## Technical specification

From the makers' page. It doesn't say which byte comes first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | `KIFF` |
| 4 | 1 | 0 = YUV, 1 = RGB |
| 5 | 1 | table of steps: 0 = KIFF's own, 1 = JPEG standard, 2 = for drawings and animation |
| 6 | 1 | quality setting, 0 to 15 |
| 7 | 1 | 0 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | | packed picture |

The packed picture is made like this. The tables of the Huffman code are not given.

1. Red, green and blue are changed to YUV. This step can be skipped.
2. The picture is cut into blocks of 8×8 pixels.
3. Each block goes through a two-dimensional DCT. The colour parts are not made smaller first, as JPEG often does.
4. The result is packed with run lengths and a Huffman code made for KIFF.

## Open questions and notes

- PNGCrushCS has an open request for KIFF, issue #561.
- Not related to the Knowledge Interchange Format, also called KIF.

## Sources

- Date: [news of the makers](http://archiv.sega-dc.de/_ch3/main_e.html): "KIFF" was added on 1 July 2000
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KIFF), CC0
- <http://archiv.sega-dc.de/_ch3/randd_e.html>
