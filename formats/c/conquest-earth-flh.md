---
id: conquest-earth-flh
name: "FLH film (Conquest Earth)"
also_known_as: []
kinds: ["animation"]
extensions: ["flh"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Data Design Interactive"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# FLH film (Conquest Earth)

Films of the strategy game Conquest Earth. They are built like FLC with 15 or 16 bits for each pixel and have two pieces of their own, one for sound and one for a picture packed with RNC. They often lie in `.wad` files.

## How to recognise it

The bytes at offset 4 are 34 12 or 43 AF. The number of bits at offset 12 is 16. Other programs also use the ending `.flh` for FLIC films with 16 bits.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/fli.rs`, function `open_flh`: a reader

## Samples

None recorded yet.

## Original software

- [Conquest Earth](https://archive.org/details/Nova_Conquest-Earth_USA) (American edition, two CDs)
- [Conquest Earth: First Encounter](https://archive.org/details/msdos_Conquest_Earth_-_First_Encounter_1997) (DOS, 1997)
- [Demo](https://archive.org/details/redump-id-119629), on a disc together with Terracide
- [Prototype](https://archive.org/details/ConquestEarth19970818) of 18 August 1997

None of them was opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md) describes the frames.

## Technical specification

The film has the head of 128 bytes and the frames of FLC, see [FLI / FLC (Autodesk Animator)](../f/fli-flc.md), with these differences:

| Signature at offset 4 | Pixels |
|---|---|
| 0x1234 | 16 bits: red in the highest 5, green in 6, blue in the lowest 5 |
| 0xAF43 | 15 bits: red, green, blue with 5 each, although the head says 16 |

The number at offset 16 is the number of frames in a second here, not a time as in FLC.

Besides frames (0xF1FA) there are parts of the kind 0x4B4C, which the tool skips. In a frame there are the pieces of FLC, for whole pictures and changes above all 25, 26 and 27, and two more:

| Kind | Data |
|---|---|
| 0x5344 | sound: 16 bits with a sign, low byte first, one channel, 22,050 samples in a second |
| 0x5555 | whole picture, 2 bytes for each pixel, packed with RNC, method 2 |

The packing RNC is described in full in [ETV video (Hercules)](../h/hercules-etv.md).

## Open questions and notes

- The tool takes 10 frames in a second if the number is 0.
- The files with the ending `.wad` aren't described here. The tool can take films out of them.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Conquest_Earth>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
