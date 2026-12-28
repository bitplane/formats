---
id: atari-8-bit-pic-mic-pi8
name: "Atari 8-bit screen picture (MIC, PIC, PI8)"
also_known_as: ["Micro-Painter picture", "Micropainter", "Graphics 15 picture", "Graphics 8 picture", "PIC v2"]
kinds: ["raster"]
extensions: ["mic", "pic", "pi8"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "<=1982"
date_basis: "sourced limit: the year of Micro-Painter"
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

# Atari 8-bit screen picture (MIC, PIC, PI8)

The plain screen memory of an Atari 8-bit computer in one of two screen modes: Graphics 15 with 4 colours, or Graphics 8 with 2. A few bytes with the colours may follow. Many programs used such files. Micro-Painter, a paint program from Datasoft, is one of them. The mode is not stored, so it has to be guessed from the ending and the size.

## How to recognise it

There is no signature. The endings are shared with many other formats, and RECOIL goes by the size:

| Ending | Size in bytes | Read as |
|---|---|---|
| `.pi8` | 7,680 | Graphics 15 |
| `.pi8` | 7,685 | Graphics 8 |
| `.pic` | 7,680 | Graphics 8 |
| `.pic` | 7,683, 7,684 or 7,685 | Graphics 15 |
| `.mic` | lines × 40, plus 0, 3, 4 or 5 | Graphics 15, at most 240 lines |

A `.pic` file of 3,325, 4,325 or 16,384 bytes is another format, for example [Atari 8-bit Visualizer](../a/atari-8-bit-visualizer.md). So is a `.mic` file of 15,872 bytes: see [AtariGraphics](../a/atarigraphics.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RECOIL](https://recoil.sourceforge.net/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil.fu, `DecodeMic`, `DecodePi8` and `DecodeGr8`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu): RECOIL's reader, with remarks on files its author met
- [RECOIL's list of formats](https://recoil.sourceforge.net/formats.html)
- [ANALOG Computing 12: Micro-Painter files](https://www.atarimagazines.com/analog/issue12/micropainter.php): the layout of a Micro-Painter file, and a loader in BASIC and assembler

## Samples

At [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Grafika): [`Anj_Potaterr.mic`](https://atarionline.pl/utils/2.%20Grafika/Grafika/Anj_Potaterr.mic), [`Draconus.pic`](https://atarionline.pl/utils/2.%20Grafika/Grafika/Draconus.pic), [`Dysk.pic`](https://atarionline.pl/utils/2.%20Grafika/Grafika/Dysk.pic), [`Slayer.pic`](https://atarionline.pl/utils/2.%20Grafika/Grafika/Slayer.pic)

## Original software

- [Micro-Painter](https://archive.org/details/a8b_Micro_Painter_1982_Datasoft), Datasoft, 1982, Atari 8-bit, disk image

## Related formats

- [Atari 8-bit ANTIC / GTIA screen dump](../a/atari-8-bit-antic-gtia-screen-dump.md): the same screens with other endings
- [AtariGraphics](../a/atarigraphics.md): a Graphics 15 screen with a second copy for filling
- [Koala MicroIllustrator](../k/koala-microillustrator.md): also `.pic`, with a header and packing
- [Atari 8-bit RastaConverter](../a/atari-8-bit-rastaconverter.md): a `.mic` screen with more files next to it that change the colours from line to line

## Technical specification

From RECOIL's source. The article in ANALOG Computing agrees for Micro-Painter: 192 lines of 40 bytes, then four colours, 7,684 bytes in all. It calls the mode Graphics 7+.

The picture begins at offset 0, with 40 bytes per line, from top to bottom. The leftmost pixel is in the highest bits.

- **Graphics 15**: 160 pixels per line, 2 bits each. Value 0 is the background (register BAK), 1 to 3 are the registers PF0, PF1 and PF2. A pixel is twice as wide as high.
- **Graphics 8**: 320 pixels per line, 1 bit each. RECOIL shows 0 as black and 1 as white.

For Graphics 15, what is left over after the last full line gives the colours, one byte per register:

| Bytes left over | Meaning |
|---|---|
| 0 | none; RECOIL takes shades of grey |
| 3 | not used. The files its author saw had three zero bytes; shades of grey again |
| 4 | BAK, PF0, PF1, PF2 |
| 5 | PF0, PF1, PF2, BAK, and one byte more |

With 5 bytes the author was not sure whether the fourth or the fifth is the background, because both were zero in all the files he had.

## Open questions and notes

- A `.pi8` file of 7,680 bytes is taken as 4 colours and a `.pic` file of the same size as 2 colours. RECOIL's source gives no reason.

## Sources

- Date: [Micro-Painter](https://archive.org/details/a8b_Micro_Painter_1982_Datasoft)
- [recoil.fu, `DecodeMic`, `DecodePi8` and `DecodeGr8`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [RECOIL's list of formats](https://recoil.sourceforge.net/formats.html)
- [ANALOG Computing 12: Micro-Painter files](https://www.atarimagazines.com/analog/issue12/micropainter.php)
