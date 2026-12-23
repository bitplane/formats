---
id: fvqc
name: "FVQC"
also_known_as: ["Fractals Vector Quantization Compressor"]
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
needs: ["date", "samples", "specification", "reverse engineering", "original software"]
---

# FVQC

A lossy picture format by a Japanese group called KiTa laboratory. The name means Fractals Vector Quantization Compressor. It was a test that the makers were still changing.

## How to recognise it

Not known. The makers wrote that they could not publish the layout yet.

## Versions and variants

The program on the makers' page is version 0.00e. They warn that later versions may not read its files.

## What opens it

No open reader was found.

## Documentation

- [Research and development page](http://archiv.sega-dc.de/_ch3/randd_e.html) of KiTa laboratory, in English: the steps, without a layout

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [KIFF](../k/kiff.md) and [CHP!](../c/chp-kita.md): by the same group

## Technical specification

From the makers' page. No byte layout is given:

1. Red, green and blue are changed to YUV.
2. The picture is cut into blocks of 8×8 pixels. Blocks that are nearly the same are found, also when mirrored.
3. A few blocks are kept as a base, and the others as differences from them.
4. The result is packed with a Huffman code.

In the test version, the width and height must be multiples of 8.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <http://archiv.sega-dc.de/_ch3/randd_e.html>
