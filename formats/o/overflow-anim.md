---
id: overflow-anim
name: "Overflow ANIM animation"
also_known_as: ["ANM"]
kinds: ["animation"]
extensions: ["anim", "anm"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=2001"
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

# Overflow ANIM animation

Animations from the OverflowADV2 and OverflowADV3 engines of the Japanese visual novel maker Overflow. They hold moving eyes and mouths, mouse pointers and buttons.

## How to recognise it

There is no signature. A file starts with a count in 4 bytes. The first frame stands at 1,668 in the kind with tracks and at 8,324 in the kind with whole pictures.

## Versions and variants

| Kind | Header | Contents |
|---|---|---|
| tracks | 1,668 bytes | small patches laid over a picture |
| whole pictures | 8,324 bytes | frames of 800 × 600 |

OverflowADV3 uses the ending `.anm`, and its packed frames have the header of a `.chd` picture.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the frames into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- VNTools-rs, format notes on [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md) and [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md): written descriptions, worked out from the programs and checked with all files of one game each

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CHAR sprite](../o/overflow-char.md): the packed frames
- [Overflow CANM animation](../o/overflow-canm.md): the animation of the engine before

## Technical specification

All numbers have 4 bytes, the low byte first.

**Tracks.** The first number is the count of tracks. Each track has a record of 96 bytes, the first one at 4:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known; 2 to 9 |
| 0x04 | 32 | places of eight frames; the first is 0, for the picture behind |
| 0x24 | 32 | lengths of the eight frames |
| 0x44 | 4 | 0 |
| 0x48 | 16 | left, top, right, bottom; the last two are inside |
| 0x58 | 8 | width, height |

A frame whose length is width × height × 3 is plain: blue, green, red, the bottom row first. Any other frame is a packed picture of 800 × 600 as described at [Overflow CHAR sprite](../o/overflow-char.md), in OverflowADV3 with the 20 bytes of a `.chd` in front.

**Whole pictures.** The first number is the count of frames. Then come place and length of each frame. Every frame is a packed picture of 800 × 600.

In the archives the file is packed once more with the LZSS described at [Overflow CRGB picture](../o/overflow-crgb.md).

## Open questions and notes

- The notes don't say how long each frame is shown. The first field of a track may be a time.
- In OverflowADV3 the y in the header of a frame is the bottom row in most files and the top row in others. No rule for that is known.

## Sources

- [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md)
- [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md)
