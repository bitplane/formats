---
id: game-boy-camera-save
name: "Game Boy Camera save memory"
also_known_as: ["Pocket Camera save", "Game Boy Camera SRAM dump"]
kinds: ["raster image"]
extensions: ["sav", "srm"]
mime_types: []
platforms: ["Game Boy", "Windows"]
developers: ["Nintendo"]
first_released: "unknown"
date_basis: "no source for the year read"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Game Boy Camera save memory

The Game Boy Camera (Pocket Camera in Japan) keeps its photographs in the battery-backed memory of its cartridge. A copy of that memory is a file of 128 KB with 30 pictures of 128×112 points in four grey levels, small versions of them, the owner's data, scores and an animation.

## How to recognise it

The file is 131,072 bytes long and starts with picture data, so there is no signature at the start. The word `Magic` stands at fixed places, among others at byte 0x010D2 and byte 0x011D0. The endings `.sav` and `.srm` are used for the save memory of every other cartridge too.

## Versions and variants

- The Japanese Pocket Camera and the Game Boy Camera have the same structure.
- In a save of the Japanese camera the four bytes `00 56 56 53` at 0x01FFC open the extra functions of a special edition for a Japanese magazine (Corocoro).
- For pictures sent to the Game Boy Printer see [Game Boy Printer capture](../g/game-boy-printer-capture.md).

## What opens it

| Program | What it does |
|---|---|
| [Inject-pictures-in-your-Game-Boy-Camera-saves](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves) | scripts for Octave and Matlab that take the pictures out of a save, put others in and show the state of the slots |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of Raphaël Boichot's tools](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/README.md): the most complete map of the memory, with the check sums
- [`decode.m`](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/Codes%20Regular%20cameras/decode.m) and [`image_extractor.m`](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/Codes%20Regular%20cameras/image_extractor.m): the scripts that read tiles and slots
- [Jeff Frohwein: Game Boy Camera information, version 1.2](https://www.devrs.com/gb/files/gbcam.txt): an older, independent description
- [AntonioND: the camera cartridge](https://github.com/AntonioND/gbcam-rev-engineer/blob/f7a18d8ea2e8ba0cda8fa835d056c8cbf269c248/doc/gb_camera_doc_v1_1_1.pdf): the sensor and the cartridge's registers

## Samples

None recorded yet.

## Original software

The camera's own program, in the cartridge.

## Related formats

- [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md): the tiles used for every picture here
- [Game Boy Printer capture](../g/game-boy-printer-capture.md): the same pictures on their way to the printer

## Technical specification

From Boichot's README; Frohwein's older text agrees on the slots. The memory has 16 banks of 8 KB.

| Place | What it is |
|---|---|
| 0x00000–0x00FFF | the last picture seen by the sensor, 128×128, in 256 tiles. When a picture is saved, the camera keeps the 128×112 points at 0x0100–0x0EFF |
| 0x01000–0x010D8 | animation, sounds, scores and counters, then `Magic` and a check sum of 2 bytes |
| 0x010D9–0x011B1 | a copy of that part |
| 0x011B2–0x011CF | 30 bytes, one for each slot: the number of the picture less 1, or FF for a slot that is free or erased |
| 0x011D0–0x011D6 | `Magic` and a check sum of 2 bytes |
| 0x011D7–0x011FB | a copy of the slot list with its check sum |
| 0x011FC–0x01FFB | the "Game Face", 128×112 |
| 0x01FFC–0x01FFF | four bytes, see "Versions and variants" |
| 0x02000–0x1FFFF | 30 slots of 4,096 bytes |

Each slot:

| Offset | Bytes | What it is |
|---|---|---|
| 0x000 | 3,584 | the picture, 128×112 points, 16 × 14 tiles |
| 0xE00 | 256 | the small version, 32×32 points, 4 × 4 tiles |
| 0xF00 | 256 | owner number, name, sex and blood type, birthday, comment, a mark for copied pictures, five hot spots, the number of the frame, then `Magic` with a check sum, and a copy of all this |

**Tiles.** They are stored in reading order. A tile is 8×8 points in 16 bytes, 2 bytes for each row. The first byte has the low bits of the row and the second the high bits, and the highest bit is the leftmost point. Value 0 is white and value 3 is black.

**Erased pictures.** Erasing only changes the slot list. The picture stays in the memory until another one is written over it.

**Text.** Names and comments use the camera's own character codes, in which 0x56 is `A`.

**Check sum.** The first byte is the sum of all data bytes of the area and the second is all of them combined with XOR, both of 8 bits. The sum starts at 0x2F and the other at 0x15; the word `Magic` is not counted. The README's own example fits this: the numbers 0 to 29 in the slot list give `E2 14`.

## Open questions and notes

- One place in the README puts the small picture at 0xDF0 in the slot. Its own table and Frohwein's text say 0xE00.

## Sources

- [README of Raphaël Boichot's tools](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/README.md)
- [`decode.m`](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/Codes%20Regular%20cameras/decode.m)
- [`image_extractor.m`](https://github.com/Raphael-Boichot/Inject-pictures-in-your-Game-Boy-Camera-saves/blob/def4204bdcabc568967a5836df515f16c28b0df8/Codes%20Regular%20cameras/image_extractor.m)
- [Jeff Frohwein: Game Boy Camera information, version 1.2](https://www.devrs.com/gb/files/gbcam.txt)
- [AntonioND: the camera cartridge](https://github.com/AntonioND/gbcam-rev-engineer/blob/f7a18d8ea2e8ba0cda8fa835d056c8cbf269c248/doc/gb_camera_doc_v1_1_1.pdf)
