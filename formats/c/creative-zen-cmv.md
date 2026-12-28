---
id: creative-zen-cmv
name: "Creative ZEN CMV"
also_known_as: ["CMV", "Creative Media Video", "Creative Video Format"]
kinds: ["video"]
extensions: ["cmv"]
mime_types: []
platforms: ["media players"]
developers: ["Creative Technology"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Creative ZEN CMV

A film for the player ZEN MX by Creative. A WAV sound file comes first, and the pictures after it. Several pictures lie one below the other in each JPEG.

## How to recognise it

A WAV file (`RIFF`, `WAVE`), followed by the text `CMV001000`.

## Versions and variants

- [SigmaTel Motion Video](../s/sigmatel-smv.md) is built nearly the same way
- [Electronic Arts CMV](../e/electronic-arts-cmv.md) and [Dwarf Fortress CMV](../d/dwarf-fortress-cmv.md) are other formats with this ending

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | its library reads the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/CreativeCmv/SPEC.md): description
- MultimediaWiki, [CMV](https://wiki.multimedia.cx/index.php?title=CMV): older description
- [Manual of the ZEN MX](https://archive.org/details/central-manuals-player_creative_ZEN_MX_English.pdf). The program Creative Centrale turns films into a kind that the player shows. The manual doesn't name CMV

## Samples

None recorded yet.

## Original software

Which program makes these files is not known. The program for films of the maker is Creative Centrale:

- [Creative ZEN Mozaic installation CD](https://archive.org/details/creative_20230909) (2008, Windows), with the installer of Creative Centrale. It was not opened for this page.

## Related formats

- [SigmaTel Motion Video](../s/sigmatel-smv.md)
- [Electronic Arts CMV](../e/electronic-arts-cmv.md)
- [Dwarf Fortress CMV](../d/dwarf-fortress-cmv.md)

## Technical specification

The WAV file has the usual layout, with IMA ADPCM, two channels and 24,000 samples in a second. The head for the pictures starts where it ends. Its numbers have 3 bytes, low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 9 | `CMV001000` |
| 9 | 3 | width |
| 12 | 3 | height |
| 15 | 3 | the stored width is a multiple of this |
| 18 | 3 | the stored height is a multiple of this |
| 21 | 3 | size of a block |
| 24 | 3 | pictures in a block |
| 27 | 3 | number of pictures |
| 30 | 6 | unknown, 1 and 0 |
| 36 | 3 | pictures in a second |
| 39 | 12 | bytes 1 |
| 51 | | blocks |

**Block:** size of the JPEG (3), the JPEG, filling. In the JPEG the pictures lie one below the other, each with the stored height. Only the upper left part with width × height is shown. The last block can have unused places.

## Open questions and notes

- Both descriptions agree. The one on the wiki is older and marks the two sizes at 15 and 18 as guesses. It gives 16 as the usual value.
- The writer of PNGCrushCS had no real file.
- At 24 and 36 the wiki isn't sure which number is which, because they are mostly equal.

## Sources

- Date: no source
- [CMV](https://wiki.multimedia.cx/index.php?title=CMV)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/CreativeCmv/SPEC.md)
- [Creative ZEN Mozaic installation CD](https://archive.org/details/creative_20230909)
