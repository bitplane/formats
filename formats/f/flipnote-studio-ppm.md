---
id: flipnote-studio-ppm
name: "Flipnote Studio PPM"
also_known_as: ["Moving Notepad", "Ugoku Memo"]
kinds: ["animation"]
extensions: ["ppm"]
mime_types: ["image/x-dsi-ppm"]
platforms: ["Nintendo DSi"]
developers: ["Nintendo"]
first_released: "2008"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Flipnote Studio PPM

Hand-drawn animations with sound from Flipnote Studio, a free program for the Nintendo DSi. People shared them on the site Flipnote Hatena. The ending is the same as that of the [PPM picture](../p/pbm-pgm-ppm.md) from Netpbm, but the two have nothing in common.

## How to recognise it

The file begins with `PARA`, and has `24 00` at offset 14. A Netpbm file begins with `P3` or `P6`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [flipnote.js](https://github.com/jaames/flipnote.js) (JavaScript) | plays the files and reads their pictures, sound and names |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Flipnote Collective: PPM format](https://github.com/Flipnote-Collective/flipnote-studio-docs/wiki/PPM-format)
- [hatena-server: PPM format](https://github.com/pbsds/hatena-server/wiki/PPM-format)
- [flipnote.js: `PpmParser.ts`](https://github.com/jaames/flipnote.js/blob/58abec9ae65d3d341f5519cc5dcbed64e59ad78a/src/parsers/PpmParser.ts), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md): another format with this ending

## Technical specification

From the Flipnote Collective's page, checked against flipnote.js. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PARA` |
| 4 | 4 | size of the animation data, *A* |
| 8 | 4 | size of the sound data |
| 12 | 2 | number of frames, less one |
| 14 | 2 | version, `24` hex |
| 16 | 2 | 1 if locked |
| 18 | 2 | number of the frame that the small picture shows, from 0 |
| 20 | 66 | names of the first, the previous and the present author: 11 letters each, UTF-16 |
| 86 | 16 | numbers of the previous and the present author, 8 bytes each, last byte first |
| 102 | 36 | previous and present file name, 18 bytes each |
| 138 | 16 | number of the first author, and part of the first file name |
| 154 | 4 | time of the last change, in seconds since the start of 2000 |
| 158 | 2 | 0 |
| 160 | 1,536 | small picture |
| 1,696 | *A* | animation data |
| 1,696 + *A* | | a byte for each frame: bits 0–2 start sound effects 1 to 3 |
| next multiple of 4 | 32 | sound header, then the sounds |
| last 144 bytes | | signature of 128 bytes (RSA-1024, SHA-1) and 16 zero bytes |

**Small picture.** 64 × 48 pixels in tiles of 8 × 8, the tiles from the left and from the top. A byte has two pixels, the left one in the low 4 bits. The colours are fixed:

| | | | | | | | |
|---|---|---|---|---|---|---|---|
| 0 `FFFFFF` | 1 `525252` | 2 `FFFFFF` | 3 `9C9C9C` | 4 `FF4844` | 5 `C8514F` | 6 `FFADAC` | 7 `00FF00` |
| 8 `4840FF` | 9 `514FB8` | 10 `ADABFF` | 11 `00FF00` | 12 `B657B7` | 13 `00FF00` | 14 `00FF00` | 15 `00FF00` |

**Animation data.** Two bytes with the size of the frame table, four unknown bytes, and two bytes of flags: bit 1 plays the film in a loop, bit 4 hides layer 1, bit 5 hides layer 2. The table has four bytes for each frame, counted from the end of the table. Frames can share a place.

**Frame.** 256 × 192 pixels: a paper with two layers of one bit on it, layer 1 on top. The first byte:

| Bits | Meaning |
|---|---|
| 0 | paper: 0 black `0E0E0E`, 1 white |
| 1–2 | colour of layer 1: 1 black or white, unlike the paper; 2 red `FF2A2A`; 3 blue `0A39FF` |
| 3–4 | colour of layer 2, in the same way |
| 5–6 | not 0: two signed bytes follow with a shift in x and y |
| 7 | 1 for a whole frame, 0 for the changes to the frame before |

48 bytes follow for layer 1 and 48 for layer 2, with two bits for each row, the lowest bits first. They tell how the row is packed. Then come the rows of layer 1 and those of layer 2:

| Kind | Data of the row |
|---|---|
| 0 | none, the row is empty |
| 1 | four bytes with a bit for each group of 8 pixels, the highest bit of the first byte for the group on the left. If it is set, a byte with the group follows |
| 2 | the same, but pixels that are not given are 1 |
| 3 | 32 bytes, all groups |

The lowest bit of a group is the pixel on the left. For a frame with changes, combine each layer with that of the frame before by exclusive or. With a shift, the older layer is first moved by that many pixels.

**Sound.** The header has the sizes of the music and of the three effects, four bytes each. After it a byte for the speed and one for the speed when the music was recorded, both as 8 less the speed, and 14 zero bytes. Speeds 1 to 8 mean ½, 1, 2, 4, 6, 12, 20 and 30 frames in a second. Each sound is IMA ADPCM with 4 bits, one channel and 8,180 samples in a second, the low 4 bits first. It begins with two bytes for the first value, one for the step and one that is not used. If the speed was changed after the recording, the music must be played faster or slower to fit.

## Open questions and notes

- The Flipnote Collective's page says both that type 0 and that type 1 is a frame with changes. flipnote.js takes 0 as the one with changes.

## Sources

- [Wikipedia: Flipnote Studio](https://en.wikipedia.org/wiki/Flipnote_Studio), for the date and the MIME type
- [Flipnote Collective: PPM format](https://github.com/Flipnote-Collective/flipnote-studio-docs/wiki/PPM-format)
- [hatena-server: PPM format](https://github.com/pbsds/hatena-server/wiki/PPM-format)
- [flipnote.js: `PpmParser.ts`](https://github.com/jaames/flipnote.js/blob/58abec9ae65d3d341f5519cc5dcbed64e59ad78a/src/parsers/PpmParser.ts)
