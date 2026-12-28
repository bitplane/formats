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
needs: ["date"]
---

# Brother / Embrid PES

Embroidery patterns for sewing machines by Brother, Babylock and Bernina. The file holds the stitches and the colours of the threads.

## How to recognise it

The file starts with `#PES` and four digits for the version, such as `#PES0001`. The extension is `.pes`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | `#PES0001` | [pyembroidery](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PesReader.py), [fmt/1957](https://pronom.nationalarchives.gov.uk/fmt/1957) |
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

- [pyembroidery: `PesReader.py`](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PesReader.py)
- [ImageMagick: `pes.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pes.c)

## Samples

- [dexvert samples: pes](https://sembiance.com/fileFormatSamples/image/pes/)

## Original software

- [PE-DESIGN 1.0](https://archive.org/details/brother-pe-design-ver-1.0-disk-1): images of both disks
- [PE-DESIGN 2.0, Dutch](https://archive.org/details/pe-desig20nl)
- [PE-DESIGN 4, upgrade](https://archive.org/details/pe-design-ver4-upgrade): disc image
- [Embird Plus 7.20](https://archive.org/details/tucows_250854_Embird_Plus): 2002, for Windows, by another maker; converts between embroidery formats

None of them was opened for this page.

## Related formats

- [Tajima DST](../t/tajima-dst-embroidery.md) and [Husqvarna HUS](../h/husqvarna-hus-embroidery.md): embroidery formats for other machines

## Technical specification

From the source of ImageMagick. After the 8 bytes at the start comes the place of the stitch part, called PEC (4 bytes, little-endian). 48 bytes into this part is the number of colours less one, then one byte for each colour, a number in a fixed table. The stitches start at 528, after a short header, as [pyembroidery's writer](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PecWriter.py) lays it out (all little-endian, places counted in this part):

| Offset | Size | Meaning |
|---|---|---|
| 512 | 2 | 0 |
| 514 | 3 | length of the stitch section, counted from 512. The small pictures of the design follow it |
| 517 | 3 | `31 FF F0` |
| 520 | 2 + 2 | width and height, in tenths of a millimetre |
| 524 | 2 + 2 | `E0 01` and `B0 01` |
| 528 | | the stitches. The first is normally a jump of 4 bytes to the starting point |

Each stitch is a step across, then a step down, from the last point. A step is one byte with a signed number of 7 bits. If the top bit is set, it is two bytes: the low 4 bits of the first and all of the second make a signed number of 12 bits. In the first byte, `10` then means a jump without a stitch, and `20` that the thread is cut. `FE B0` and one more byte change the colour, and `FF 00` ends the pattern.

## Open questions and notes

- The arithmetic in ImageMagick's reader comes to 560 for the start of the stitches, which looks like a slip.

## Sources

- Date: no source
- [dexvert: `src/format/image/pes.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pes.js)
- [pyembroidery: `PesReader.py`](https://raw.githubusercontent.com/EmbroidePy/pyembroidery/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PesReader.py)
- [ImageMagick: `pes.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pes.c)
- [fmt/1957](https://pronom.nationalarchives.gov.uk/fmt/1957)
