---
id: overflow-manp
name: "Overflow MANP animation"
also_known_as: []
kinds: ["animation"]
extensions: ["manp"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=2002"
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

# Overflow MANP animation

Small animations with their own times and loops, from the MainSystem engine of the Japanese visual novel maker Overflow.

## How to recognise it

The file is a list of chunks with the names `PICT`, `SEQS` and, at the end, `ENDE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the frames into PNG and writes the order of the frames as text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, format notes on MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md): a written description, worked out from the program and checked with all files of one game

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CHAR sprite](../o/overflow-char.md): the frames are complete `.chr` pictures

## Technical specification

A chunk has a name of 4 letters, the length of its data (4 bytes, the low byte first) and the data. `ENDE` has the length 0.

**`PICT`** starts with pairs of 4-byte numbers: the number of a frame and its place in the data of the chunk. A pair whose first number is −1 ends the list. Each frame is a complete `.chr` picture as described at [Overflow CHAR sprite](../o/overflow-char.md).

**`SEQS`** starts with the same kind of list, for sequences. A sequence is a row of 4-byte instructions. The highest byte says what to do, the other three are n:

| Code | Meaning |
|---|---|
| 00 | end |
| 10 | show frame n |
| 11 | show nothing |
| 20 | wait n milliseconds |
| 21 | the same, at a place where the animation may be held |
| 80, 81 | repeat what stands between them n times; 0 = for ever |
| 82, 83 | repeat what stands between them until n milliseconds have passed |
| 90 | run one of the next n sequences, chosen by chance |

## Open questions and notes

None recorded yet.

## Sources

- [VNTools-rs, format notes on MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md)
