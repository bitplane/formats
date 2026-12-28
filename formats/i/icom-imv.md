---
id: icom-imv
name: "IMV video (ICOM Simulations)"
also_known_as: ["ICOM video"]
kinds: ["animation"]
extensions: ["imv"]
mime_types: []
platforms: ["DOS"]
developers: ["ICOM Simulations"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the files on a disc"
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

# IMV video (ICOM Simulations)

Films with 256 colours from games of ICOM Simulations. Whole pictures are plain, and the others have a bit for each pixel that tells whether it changes.

## How to recognise it

The file starts with the number 40 (4 bytes), a 0 (4 bytes) and a 2 (2 bytes). At offset 40 the numbers 28, 40 and 1 follow in the same sizes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/icom.rs`: a reader

## Samples

- 162 `.imv` files of February 1993 on the disc of [Sherlock Holmes: Consulting Detective, volume 1](https://archive.org/details/Sherlock_Holmes_Consulting_Detective_Vol._1_Ver._4_ICOM_Simulations), for example `DEMO/GLASS.IMV` (724,992 bytes)

## Original software

- [Sherlock Holmes: Consulting Detective, volume 1, version 4](https://archive.org/details/Sherlock_Holmes_Consulting_Detective_Vol._1_Ver._4_ICOM_Simulations), DOS, disc

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a row of parts that are gathered in blocks. A block starts at a multiple of 2048. Each part has a head of 10 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the part with this head |
| 4 | 4 | size of the part before |
| 8 | 2 | kind |

A size of 0 marks the last part of a block. It goes up to the next block, or ends the film if there is none.

| Kind | Data |
|---|---|
| 1 | head of the film, the second part of the file, see below |
| 2 | start of a block, 40 bytes: place of the next block in units of 2048 bytes (2), 0 for none, then 28 unknown bytes |
| 4 | frame with changes |
| 8 | whole frame |
| 0x20 | whole frame with colours |
| 0x40 | 4 unknown bytes and a palette from colour 0 on |

**Head of the film,** offsets in the part:

| Offset | Size | Meaning |
|---|---|---|
| 10 | 6 | unknown |
| 16 | 2 | width, up to 320 |
| 18 | 2 | height, up to 200 |
| 20 | 2 | frames in a second |
| 22 | 2 | samples in a second, 0 for no sound |
| 24 | 4 | unknown |

**Frame.** All three kinds start with the number of the frame (4 bytes) and a size of the sound s (2 bytes). If s isn't 0, s − 18 bytes of sound follow and then 2 bytes that are skipped. Samples have 8 bits without a sign, one channel. Then comes the picture:

- **Kind 8:** width × height pixels.
- **Kind 0x20:** a size (2 bytes, width × height + 2), the pixels, the first colour (2 bytes), the number of colours (2 bytes) and the colours.
- **Kind 4:** changes up to the end of the part. The picture is taken as one row of pixels in groups of eight. For each group there is a byte with a bit for each pixel, the highest first; for each 1 the new pixel follows. The byte 5 is special, because another byte follows it at once. If that is 2, a number of 2 bytes comes next, and this many groups stay as they were. If it is any other value, it has no meaning, and the 5 is a normal byte with bits, whose two pixels come after it.

Colours are red, green, blue up to 63.

## Open questions and notes

- The tool takes the first two parts as fixed, 40 and 28 bytes long.
- This rests on one reader. No search for a second one was made.

## Sources

- Date, as a limit: [file list of Sherlock Holmes: Consulting Detective, volume 1](https://archive.org/details/Sherlock_Holmes_Consulting_Detective_Vol._1_Ver._4_ICOM_Simulations)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
