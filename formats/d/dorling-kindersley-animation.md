---
id: dorling-kindersley-animation
name: "Dorling Kindersley animation (ANI)"
also_known_as: []
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["Windows"]
developers: ["Dorling Kindersley"]
first_released: ""
date_basis: "no source"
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

# Dorling Kindersley animation (ANI)

Films from the CD-ROMs of the British publisher Dorling Kindersley, some with sound. A film only holds what moves. The still picture behind it is a separate file with the same name and the extension `.dib`.

## How to recognise it

`funky!` at offset 52, or at 86 in files with packed sound

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [na_game_tool](https://nihav.org/game_tool.html) (Rust) | converts the films to AVI; needs the `.dib` file for the colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [na_game_tool](https://nihav.org/game_tool.html) 0.6.0: `src/input/decoders/dkanim.rs`, source of a reader

## Samples

The files are part of the CD-ROMs.

## Original software

None recorded yet.

## Related formats

- [Dorling Kindersley SBMP](../d/dorling-kindersley-sbmp.md): large pictures by the same publisher
- [BMP](../b/bmp.md): the still picture

## Technical specification

From the source of na_game_tool. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 2 | number of pictures |
| 4 | 2 | not known |
| 6 | 2 | pictures in a second |
| 8 | 6 | not known |
| 14 | 16 | sound, as in a WAV file: kind (0 none, 1 not packed, 2 Microsoft ADPCM), channels, values in a second (4 bytes), bytes in a second (4 bytes), size of a block, bits |

With kind 2 come the length of the rest (2), values in a block (2), the number of pairs of factors (2), and the pairs (4 bytes each).

**Each picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 4 | length of the sound |
| 6 | 8 | left, top, right and bottom of the part that changes (2 bytes each) |
| 14 | 4 | number of pixels in this part |
| 18 | 4 | length of the packed pixels |
| 22 | 6 | `funky!` |
| 28 | | the sound, then the pixels |

If left or top has one of its two highest bits set, nothing changes.

The pixels go from left to right and from the top down. After a code of 0 to 127, the next byte is repeated that many times. After a higher code, (code − 128) pixels follow. A run can go on in the next row. If the part has an odd width, each row has one more pixel, which isn't shown.

The `.dib` file is a Windows bitmap with 256 colours, packed with RLE8. It gives the first picture, the size and the palette.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [na_game_tool](https://nihav.org/game_tool.html)
