---
id: brother-embrid-pes
name: "Brother / Embrid PES"
also_known_as: ["Program Embroidery Stitch", "PES"]
kinds: ["vector"]
extensions: ["pes"]
mime_types: []
platforms: []
developers: ["Brother"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1957"]
  wikidata: []
  loc: []
  dexvert: ["pes"]
opened_by: "library"
status: researched
needs: ["date", "original software"]
---

# Brother / Embrid PES

Embroidery patterns for sewing machines by Brother, Babylock and Bernina. The file holds the stitches and the colours of the threads.

## How to recognise it

The file starts with `#PES` and four digits for the version, such as `#PES0001`. The extension is `.pes`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | `#PES0001` | [pyembroidery](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/main/pyembroidery/PesReader.py), [fmt/1957](https://pronom.nationalarchives.gov.uk/fmt/1957) |
| 2, 2.2, 3 | not found | `#PES0020`, `#PES0022`, `#PES0030` | as above |
| 4 | not found | `#PES0040`; adds name, author and notes | as above |
| 5, 5.5, 5.6 | not found | `#PES0050` and so on; adds a list of threads | as above |
| 6 to 10 | not found | `#PES0060` to `#PES0100` | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| ImageMagick (via dexvert) | separate converter |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) | reads and writes the stitches; skips the shapes that some versions also hold |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pyembroidery: `PesReader.py`](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/main/pyembroidery/PesReader.py)
- [ImageMagick: `pes.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pes.c)

## Samples

- [dexvert samples: pes](https://sembiance.com/fileFormatSamples/image/pes/)

## Original software

None recorded yet.

## Related formats

- [Tajima DST](../t/tajima-dst-embroidery.md) and [Husqvarna HUS](../h/husqvarna-hus-embroidery.md): embroidery formats for other machines

## Technical specification

From the source of ImageMagick. After the 8 bytes at the start comes the place of the stitch part, called PEC (4 bytes, little-endian). 48 bytes into this part is the number of colours less one, then one byte for each colour, a number in a fixed table. The stitches start 532 bytes into the part. Each is a step across and down from the last point. A step takes one byte with 7 bits, or two bytes with 12 bits if the top bit is set. `FE B0` and one more byte change the colour, and `FF 00` ends the pattern.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/pes.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pes.js)
- [pyembroidery: `PesReader.py`](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/main/pyembroidery/PesReader.py)
- [ImageMagick: `pes.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pes.c)
- [fmt/1957](https://pronom.nationalarchives.gov.uk/fmt/1957)
