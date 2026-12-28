---
id: kheops-studio-ksv
name: "Kheops Studio Video"
also_known_as: ["KSV", "KSV1"]
kinds: ["video"]
extensions: ["ksv"]
mime_types: []
platforms: ["Windows"]
developers: ["Kheops Studio"]
first_released: "<=2004"
date_basis: "sourced limit: the dates of the films on the disc of Return to Mysterious Island, September 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Kheops Studio Video

A film file of games by Kheops Studio. The pictures are in MPEG-4, the sound in the ADPCM of Cryo Interactive.

## How to recognise it

The letters `KSV1` at the start.

## Versions and variants

- With sound (byte 6 is 0xB0) and without

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`kheopsStudioVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/kheopsStudioVideo/kheopsStudioVideo.txt): description, with a reader beside it whose file says it was written by an AI program
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ksv/SPEC.md): description

## Samples

- [Return to Mysterious Island, disc 1](https://archive.org/details/return-to-mysterious-island-disc-1): the folder `datas/CMN/CMN/vid` has `Kheops.ksv`, `TAC.ksv` and `gps.ksv`

## Original software

- [Return to Mysterious Island, demo](https://archive.org/details/ReturnToMysticIsland), 2004, for Windows
- [Return to Mysterious Island, disc 1](https://archive.org/details/return-to-mysterious-island-disc-1), 2004, for Windows; image of the CD
- [Echo: Secrets of the Lost Cavern, demo](https://archive.org/details/EchoSecretOfTheLostCavern), 2005, for Windows
- [Treasure Island, demo](https://archive.org/details/Treasure_Island_demo), 2006, for Windows
- [Nostradamus, demo](https://archive.org/details/Nostradamus_demo), 2007, for Windows
- [Return to Mysterious Island 2, demo](https://archive.org/details/Mysterious_Island_2_demo), 2009, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `KSV1` |
| 4 | 2 | 0x0100: the size at 12 is that of the file. 0: it leaves out the filling bytes between chunks |
| 6 | 1 | 0xB0 with sound, 0 without |
| 7 | 1 | bits of a pixel on the screen, 16 |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | size |
| 16 | 4 | number of pictures |
| 20 | 4 | 0 or `V200` |
| 24 | 2 | time t of a picture in 1/200 second |
| 26 | 2 | 2 |
| 28 | 4 | width × height × 2 |
| 32 | 32 | text about the maker |
| 64 | | blocks |

**Block:** its size with these 4 bytes (4), then chunks. A size of 0 ends the file.

**Chunk:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size with this head, without filling |
| 4 | 2 | `XV` picture, `AA` sound |
| 6 | 1 | 0 |
| 7 | 1 | in `AA` the number of filling bytes at the end of the data. In `XV` it can be ignored |
| 8 | | data |

The next chunk starts at a multiple of 4, counted from the start of the file. A block has one picture and at most one piece of sound before it.

**Picture:** a piece of a stream in MPEG-4 Visual (ISO/IEC 14496-2) with one picture. The rate comes from the time t, not from the stream.

**Sound.** The first `AA` starts with:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 12 | `CRYO_APC1.20` |
| 12 | 4 | number of samples in a channel |
| 16 | 4 | samples in a second |
| 20 | 4 | first value left, signed |
| 24 | 4 | first value right, signed |
| 28 | 4 | 1: two channels |

All other bytes of all `AA` together are one stream of IMA ADPCM with 4 bits for a sample. The high half of a byte comes first. With two channels it is the left one. The step starts at 0. The change of the value is ((2 × (n & 7) + 1) × step) / 8 without the rest, taken off if bit 3 of n is 1.

## Open questions and notes

- PNGCrushCS follows the description of dexvert.
- What the time field means was found by comparing it with the sound, not from the player.

## Sources

- Date and samples: [Return to Mysterious Island, disc 1](https://archive.org/details/return-to-mysterious-island-disc-1), list of files
- [`kheopsStudioVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/kheopsStudioVideo/kheopsStudioVideo.txt)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Ksv/SPEC.md)
