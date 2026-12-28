---
id: overflow-canm
name: "Overflow CANM animation"
also_known_as: []
kinds: ["animation"]
extensions: ["canm"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Overflow CANM animation

Small moving parts, such as mouths, laid over a background or figure in the first visual novel engine of the Japanese maker Overflow.

## How to recognise it

There is no signature. The ending is `.canm`, and the file starts with four records of 16 bytes, whose places have to lie inside the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the frames into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, format notes on the first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md): a written description, worked out from the program and checked with all files of one game

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow ANIM animation](../o/overflow-anim.md): the animation of the next engine
- [Overflow CRGB picture](../o/overflow-crgb.md) and [Overflow CHAR sprite](../o/overflow-char.md): what the parts are laid over

## Technical specification

The file starts with four records, one for each track. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | x, y, width, height, 2 bytes each |
| 0x08 | 1 | kind: 0 = not used, 1 = mouth that moves with the voice, 3 = patch with one frame |
| 0x09 | 1 | number of the character whose voice moves the track |
| 0x0A | 1 | number of frames |
| 0x0B | 1 | not known |
| 0x0C | 4 | place of the first frame |

The frames of a track follow each other without packing. A pixel has 4 bytes: opacity, blue, green, red. The bottom row comes first. The opacity is a number out of 128.

While a voice is loud, the program changes the mouth every 125 milliseconds in a fixed order of the frames 0, 1 and 2. When it is quiet, it shows frame 0. The file has no times of its own.

## Open questions and notes

None recorded yet.

## Sources

- [VNTools-rs, format notes on the first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md)
