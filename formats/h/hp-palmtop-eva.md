---
id: hp-palmtop-eva
name: "EVA (HP palmtop animation)"
also_known_as: ["Easy Video Animation", "EVA3", "EVA5"]
kinds: ["animation", "video"]
extensions: ["eva"]
mime_types: []
platforms: ["HP 100LX/200LX"]
developers: ["Tetsushi Yamamoto"]
first_released: "<=1997"
date_basis: "sourced limit: the date of the file `PEVA250.COM` on a disc"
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

# EVA (HP palmtop animation)

Small grey films for the palmtop computers HP 100LX and 200LX, 96 × 92 pixels with four levels. EVA3 stores whole pictures. EVA5 stores sound and only what changed.

## How to recognise it

The letters `EVA3` or `EVA5` at the start.

## Versions and variants

- EVA3: without sound and packing
- EVA4: the head of EVA3 with packed pictures, without sound
- EVA5: with sound and packing
- [EVA](../e/eva.md) is another format with the same name

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`evaVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/evaVideo/evaVideo.txt): description, with a reader beside it whose file says it was written by an AI program
- MultimediaWiki, [EVA](https://wiki.multimedia.cx/index.php?title=EVA): description of all three versions
- PNGCrushCS, [`eva-format.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Eva/eva-format.md): description made from that of MultimediaWiki
- `pds/multimedia/eva5fmt.zip` (6,604 bytes) on the [HP 200LX Millenium CD](https://archive.org/details/HP200LX_Millenium_CD_Hitel_PDA): by its name a description of EVA5. Not opened

## Samples

- The [HP 200LX Millenium CD](https://archive.org/details/HP200LX_Millenium_CD_Hitel_PDA) has `pds/korea/2.eva` (870,062 bytes) and `pds/korea/evasmpl.lzh` (145,710 bytes)

## Original software

- [HP 200LX Millenium CD](https://archive.org/details/HP200LX_Millenium_CD_Hitel_PDA), made by the HP palmtop users of the Korean network HiTEL. It has the player `must/clkupdrv/PEVA250.COM` (10 November 1997) and the packages `eva250.zip` and `z3_eva.zip` in `pds/multimedia`

It was not opened for this page.

## Related formats

- [EVA](../e/eva.md): another format with this name

## Technical specification

Numbers have the low byte first. After the 4 letters comes a comment of any length that ends with the byte 0x1A. The head starts right after it.

**Head of EVA3:** number of pictures (2), pictures in a second (1), 0 (1). Then come the pictures with 2208 bytes each.

**EVA4** has the same head. Each picture is its packed size (2) and the packed data, as in EVA5 (MultimediaWiki).

**Head of EVA5:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | number of pictures |
| 2 | 2 | width, 96 |
| 4 | 2 | height, 92 |
| 6 | 1 | bits of a pixel, 2 |
| 7 | 1 | width to height as shown × 16, 0x18 for 3 to 2 (dexvert). Pictures in a second (MultimediaWiki) |
| 8 | 1 | kind of sound k |
| 9 | 2 | samples in a second r |
| 11 | 2 | bytes of sound at each picture a |
| 13 | 1 | 0 |

Then come the pictures, each with a bytes of sound, the size of the packed picture (2) and the packed picture. A picture is shown for a × 2^k / r seconds.

**Pixels.** A byte has 4 pixels, the left one in the highest bits. 0 is black, 3 is white. The rows go from top to bottom with 24 bytes each.

**Sound.** The samples have no sign and one channel. k = 0: 8 bits. k = 1: 4 bits, high half first. k = 2: 2 bits, highest first. They are the upper bits of a sample with 8 bits.

**Packing of EVA4 and EVA5.** It works on the 2208 bytes of the picture, which starts as a copy of the last one. The place starts at 0. The upper 2 bits of a byte tell what to do:

| Bits | Meaning |
| --- | --- |
| `00aaabbb` | go on by a bytes, then copy b bytes that follow |
| `01aaaaaa` | go on by a bytes |
| `10bbbbbb` | copy b bytes that follow |
| `11aaaccc` | go on by a bytes, then write one byte c times: the one before the new place (dexvert), or the next one of the packed data (MultimediaWiki) |

All numbers count from 0, nothing is added. In the first reading the byte before the place can be one from the last picture. After the last command the place is 2208.

## Open questions and notes

- The descriptions disagree on the command `11aaaccc` and on the byte at offset 7. That of dexvert says that it rests on the maker's own description and code, and on the original player. No file was opened to decide it.

## Sources

- Date, as a limit: [file list of the HP 200LX Millenium CD](https://archive.org/details/HP200LX_Millenium_CD_Hitel_PDA)
- [`evaVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/evaVideo/evaVideo.txt)
- [EVA](https://wiki.multimedia.cx/index.php?title=EVA)
- [`eva-format.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Eva/eva-format.md)
