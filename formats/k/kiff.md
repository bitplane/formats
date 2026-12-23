---
id: kiff
name: "KIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["kif", "kiff"]
mime_types: []
platforms: []
developers: ["KiTa laboratory"]
first_released: "<=2001"
date_basis: "sourced"
registry_ids:
  just_solve: "KIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "original software", "reverse engineering"]
---

# KIFF

KIFF (Kt Interchange File Format) is a lossy picture format by a Japanese group called KiTa laboratory. Its web page says it works in the same way as [JPEG](../j/jpeg.md) and makes files about half the size.

## How to recognise it

KIFF files begin with the ASCII signature "`KIFF`".

## Versions and variants

No versions were found.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Research and development page](http://archiv.sega-dc.de/_ch3/randd_e.html) of KiTa laboratory, in English: describes the steps of the compression, but not the file layout. It has a section on reference software.

## Samples

None recorded yet.

## Original software

- Where: no copy found by title on archive.org
- Best starting point available: nothing found yet

## Related formats

- [JPEG](../j/jpeg.md): the same method in outline

## Technical specification

From the makers' page; no byte layout is given:

1. Red, green and blue are changed to YUV. This step can be skipped.
2. The picture is cut into blocks.
3. Each block goes through a two-dimensional DCT.
4. The result is packed with run lengths and a Huffman code made for KIFF.

## Open questions and notes

- No copy of the reference software was found on archive.org by title.
- The same page describes two more formats by the group: CHP! (lossless blocks) and FVQC (fractal).
- PNGCrushCS has an open request for KIFF, issue #561.
- Not related to the Knowledge Interchange Format, also called KIF.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KIFF), CC0
- <http://archiv.sega-dc.de/_ch3/randd_e.html>
