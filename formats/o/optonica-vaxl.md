---
id: optonica-vaxl
name: "Videostream VAXL (Optonica)"
also_known_as: ["IFF VAXL"]
kinds: ["video"]
extensions: ["vaxl"]
mime_types: []
platforms: ["Amiga"]
developers: ["Optonica"]
first_released: "<=1992"
date_basis: "sourced limit: the date of a file on a disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Videostream VAXL (Optonica)

Films for the Amiga that are read from the disk while they run. The pictures are in HAM, the mode with 4096 colours, and aren't packed.

## How to recognise it

The file starts with `FORM`, and `VAXL` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/vaxl.rs`: a reader

## Samples

- [Pandora's CD](https://archive.org/details/pandoras-cd): `EDUCATION/VIDEO/EDEye.VAXL`, `IND/VideoClips/DL1.VAXL`, `INTRO/VIDEOCLIPS/BM0.VAXL`, `POI-DEMO/COMPLETE/BradWindmill/WINDMILL.VAXL` and others

## Original software

- [Pandora's CD](https://archive.org/details/pandoras-cd) (Optonica, 1993, Commodore CDTV)
- [Insight: Technology](https://archive.org/details/insight-technology) (Optonica, 1993)
- [Insight: Dinosaurs](https://archive.org/details/insight-dinosaurs) (Optonica, 1994)

Only the first is known from its file list to have such films.

## Related formats

- [ILBM](../i/ilbm.md) tells more about HAM.

## Technical specification

This is an IFF file: `FORM`, size (4 bytes), `VAXL`, then blocks with a name, a size (4 bytes) and data. Numbers have the high byte first.

First comes `VXHD`, the head, with at least 28 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | unknown |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | number of planes, 6 |
| 14 | 6 | unknown |
| 20 | 2 | samples of sound in a second |
| 22 | | unknown |

Then these blocks repeat:

| Name | Data |
|---|---|
| `TMCD` | 8 bytes: 4 unknown, then how long the frame lasts in 60ths of a second (4) |
| `COLS` | palette, up to 64 colours of 2 bytes: 4 bits each for red, green and blue in the lower 12 bits. The picture uses the first 16 |
| `SAMP` | sound, 8 bits with a sign, one channel |
| `BMAP` | picture. With it the frame is complete |

**Picture.** Six whole planes follow one another, that for the lowest bit first. A plane has width × height / 8 bytes, the highest bit is the left pixel, and the top row comes first. The six bits of a pixel are read as HAM:

| Highest 2 bits | The lower 4 bits are |
|---|---|
| 0 | the number of a colour in the palette |
| 1 | the new blue; red and green stay as in the pixel before |
| 2 | the new red |
| 3 | the new green |

The colour kept for the red, green and blue changes starts as black at the top left. This reader carries it on from the end of one row to the start of the next. Readers of [ILBM](../i/ilbm.md) start each row from colour 0 of the palette instead, so the left edge can come out differently.

## Open questions and notes

- This rests on one reader. One web search for others found none.

## Sources

- Date: the file list of [Pandora's CD](https://archive.org/details/pandoras-cd) gives 30 April 1992 for `WINDMILL.VAXL`
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
