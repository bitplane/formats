---
id: pushover-graphics
name: "Pushover graphics"
also_known_as: ["PLX", "BCX", "PIX", "DLX", "SPX", "ANX"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["plx", "bcx", "pix", "dlx", "spx", "anx", "flx"]
mime_types: []
platforms: ["DOS"]
developers: ["Red Rat Software"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples"]
---

# Pushover graphics

The pictures of Pushover, a puzzle game from 1992 in which an ant pushes over rows of dominoes. This page is about the DOS files. There are pieces of background, decorations, full pictures, changes to those pictures, and moving figures. They have 16 colours in most places, and nearly all are packed.

## How to recognise it

Most files start with `RNC` and the byte 01: they are packed with the general packer RNC ProPack, method 1, and need the key 1984 (hexadecimal) to unpack. The unpacked data has no signature. A `.PIX` file is 32,034 bytes long when it is unpacked.

## Versions and variants

| Ending | Content |
|---|---|
| `.BCX` | background pieces of 16 × 16 for one theme, 151 to 400 of them |
| `.PLX` | decorations of 16 × 16, 24 for each theme; `BOX.PLX` has 9 |
| `.PIX` | a picture of 320 × 200 with its palette |
| `.DLX` | changes that make a `.PIX` picture move |
| `.SPX` | the dominoes, and one file with the ant |
| `.ANX` | the ant, with a position for each frame |
| `.FLX` | film scenes with 256 colours; see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) |
| `.PAL` | the 16 colours of a theme |

## What opens it

| Program | What it does |
|---|---|
| [pushover](https://github.com/VorticonCmdr/pushover) (a version of the game for the browser, with viewers and a theme editor) | reads all these files, and has scripts that turn them into PNG |

It was made with the help of AI: its commits link to sessions of Claude. The other open version of the game, Domino-Chain, has its own graphics.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Pushover](https://moddingwiki.shikadi.net/wiki/Pushover), with a page for each kind of file, by the author of the browser version
- pushover, notes on [`.PLX` and `.BCX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/plx-bcx.md), [`.PIX` and `.DLX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/ani-pix-dlx.md), [`.SPX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/spx.md), [the dominoes](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/domino-gameplay-sprites.md), [the ant](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/ant-sprites.md), [`.PAL`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/pal.md), [the packing](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/rnc.md) and [`.FLX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/flx.md)

## Samples

None recorded yet.

## Original software

Pushover, published by Ocean Software in 1992 for DOS, the Amiga, the Atari ST and the Super Nintendo.
- [Images of the floppy disks](https://archive.org/details/002045-Pushover) for DOS (1992)

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the format of the `.FLX` films

## Technical specification

All numbers are big-endian, except in `.FLX`. The packed files have the usual 18-byte header of RNC: `RNC` and 01, the unpacked and packed size as 4-byte numbers, two checksums, and two more bytes.

**`.PAL`.** 64 bytes: 16 colours of two bytes, in the Amiga form 0RGB with 4 bits for each part, and 32 zero bytes. To get 8 bits, multiply a part by 17.

**`.BCX` and `.PLX`.** No header. Each picture is 16 × 16 pixels in 160 bytes: five whole planes of 32 bytes, for bits 0 to 4 of the pixel. The highest bit is the left pixel. The value 0 is clear. For all others the low four bits are the colour, so 16 is colour 0 drawn solid.

**`.PIX`.** 16 colours as in `.PAL`, two bytes of unknown meaning, and 320 × 200 pixels. Each group of 16 pixels has 8 bytes, two for each of the planes 0 to 3.

**`.DLX`.** Groups of changes. Each group starts with a signed 2-byte count, and a count of 0 or less ends the list. The count is the number of 6-byte records: a 2-byte word H and two plane words.

- The pixel position in the 320-pixel wide picture is (H and 7FF8 hexadecimal) × 2. The record changes 16 pixels.
- If the bit with value 4 is set in H, the two words are for planes 2 and 3, otherwise for planes 0 and 1. Two records for the same position belong together.
- The value is combined with the pixels by exclusive or, so doing the same group twice brings the old picture back.

How long each group stays on the screen isn't in the description, nor what the data after the end is.

**`.SPX`.** Frames one after the other. Each has a layout byte, a height byte, and the pixels. A frame can use five places of 16 pixels in a width of 80. The low three bits of the layout byte say how many places are stored, and the top five bits which ones, the highest bit for the left one. The pixels are five whole planes of 2 bytes × places × height. The number of frames in each group is only in the program. `ANT10B29.SPX` has 110 frames.

**`.ANX`.** Blocks, each with a 2-byte number of frames, one signed byte for each frame with its vertical position, a byte to make this even, and then the frames as in `.SPX`.

**`.FLX`.** The layout of an [FLI film](../f/fli-flc.md): 128-byte header with the type AF11, and frames with the blocks for palette, changed lines, clear, runs and plain pixels.

## Open questions and notes

- The notes describe each part of an `.FLX` frame as having a 2-byte length, 2-byte flags and a 2-byte type. In FLI the first two are one 4-byte length, which gives the same bytes.
- `QUAVERS.ICN` isn't packed and its layout isn't known.

## Sources

- Date: [Wikipedia: Pushover](https://en.wikipedia.org/wiki/Pushover_%28video_game%29)
- [ModdingWiki: Pushover](https://moddingwiki.shikadi.net/wiki/Pushover)
- [`.PLX` and `.BCX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/plx-bcx.md)
- [`.PIX` and `.DLX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/ani-pix-dlx.md)
- [`.SPX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/spx.md)
- [the dominoes](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/domino-gameplay-sprites.md)
- [the ant](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/ant-sprites.md)
- [`.PAL`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/pal.md)
- [the packing](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/rnc.md)
- [`.FLX`](https://github.com/VorticonCmdr/pushover/blob/7a6bc884ce7c1bb669ccf05f04c536dce724a187/docs/formats/flx.md)
