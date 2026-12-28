---
id: sprcryo
name: "Cryo sprite bank"
also_known_as: ["SPRCRYO", "SPWCRYO", "SPR"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Cryo Interactive"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Cryo sprite bank

Sprites from adventure games by Cryo Interactive such as Atlantis II and Atlantis III: cursors, bags and buttons. The rows are made of runs, and parts of a sprite can darken the picture behind them.

## How to recognise it

The file starts with `SPRCRYO ` (with a space), `SPRCRYO1` or `SPWCRYO `.

## Versions and variants

| Signature | Holds |
|---|---|
| `SPRCRYO `, `SPRCRYO1` | sprites |
| `SPWCRYO ` | sprites placed on the six faces of a view all around |

## What opens it

| Program | What it does |
|---|---|
| [atlantis-native](https://github.com/ripleyXLR8/atlantis-native) | a new version of the two Atlantis games in Rust; draws the sprites. Nearly all its commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [atlantis-native, `spr.rs` for Atlantis II](https://github.com/ripleyXLR8/atlantis-native/blob/633b3c458ae64bb4a7e8552fb7580331d817e68f/crates/atlantis2-data/src/spr.rs): the header, the colour tables and the runs
- [atlantis-native, `spr.rs` for Atlantis III](https://github.com/ripleyXLR8/atlantis-native/blob/633b3c458ae64bb4a7e8552fb7580331d817e68f/crates/atlantis3-data/src/spr.rs): direct colours and `SPWCRYO `
- [Game Extractor, `Viewer_BF_CRYOBF_SPR_SPRCRYO.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BF_CRYOBF_SPR_SPRCRYO.java): an unfinished reader that is switched off

## Samples

None recorded yet.

## Original software

- [Atlantis II, French version](https://archive.org/details/Cryo_Atlantis_II_French_Version_Win95_1999) (1999), four discs
- [Beyond Atlantis](https://archive.org/details/beyond-atlantis-your-journey-awaits-v1.1-2000-cryo-dreamcatcher-4-cd-set) (2000), the same game in English
- [Atlantis I and II, German](https://archive.org/details/die-legende-atlantis-1-und-2-cryo-2000) (2000)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

All of this comes from one new version of the games, written with an AI from the original programs. Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 8 | signature |
| 4 | flags |
| 512 or 1,024 | colour table, if flag 4 or 8 is set |
| 4 | number of sprites |
| 4 each | place of each sprite, counted from the start of this list; 0 = no sprite |

| Flag | Meaning |
|---|---|
| 0x001 | the file is an `SPWCRYO ` |
| 0x004 | the table has 256 colours of 16 bits: blue in the lowest 5 bits, then green, then red |
| 0x008 | the table has 256 colours of 4 bytes: blue, green, red, not used |
| 0x200 | shadow runs have no byte for the strength |
| 0x800 | each sprite has a normal position |

A **sprite** starts with its normal position (x and y, 2 bytes each) if flag 0x800 is set. Then come width, height and the point that is put on the wanted position, x and y, with 2 bytes each. For each row there are 4 bytes with the place of its data, counted from the end of this list.

A **row** is a list of runs. Each starts with one byte. Its low bits say what comes next, but their meaning depends on the run before. The number of pixels is in the upper bits: "n: 3" means that the lowest 3 bits are dropped and 1 is added to the rest.

| Run before | Bit 0 is 1 | Low bits 10 | Low bits 100 | Low bits 000 |
|---|---|---|---|---|
| start of the row | skip, n: 1 | bit 2 is 0: mixed, 1: shadow; n: 3 | colour, n: 3 | end |
| mixed | bit 1 is 0: skip, 1: colour; n: 2 | end | mixed, n: 3 | shadow, n: 3 |
| colour | mixed, n: 1 | bit 2 is 0: shadow, 1: colour; n: 3 | skip, n: 3 | end |
| shadow | bit 1 is 0: mixed, 1: skip; n: 2 | end | shadow, n: 3 | colour, n: 3 |
| skip | mixed, n: 1 | shadow, n: 2 | skip, n: 3 | colour, n: 3 |

- **skip:** the pixels stay clear.
- **colour:** one colour number for each pixel follows.
- **mixed:** two bytes for each pixel follow, a strength and a colour number. The picture behind is darkened by the strength, and the colour is added.
- **shadow:** one byte with the strength for the whole run follows; the picture behind is darkened. With flag 0x200 there is no byte, and the picture gets half as bright.

A strength f goes from 0 to 31. Darkening multiplies each part of the colour by about (31 − f) / 32. The row also ends when it has all its pixels.

**Direct colours.** If the flags without 0x001, 0x400 and 0x800 are 0x0B0, the pixels have 16 bits, and with 0x130 they have 32 bits. A row then starts with 4 bytes that say where its control bytes are, counted from these 4 bytes. The pixels follow at once. The strengths are among the control bytes.

**Simple rows.** With 0x0A0 (16-bit pixels), 0x028 and 0x068 (colour numbers) there are only three kinds of runs:

| Run before | Bit 0 is 1 | Low bits 10 | Low bits 00 |
|---|---|---|---|
| start of the row | skip, n: 1 | pixels, n: 2 | end |
| pixels | pixels, n: 1 | skip, n: 2 | end |
| skip | pixels, n: 1 | skip, n: 1 | skip, n: 1 |

**`SPWCRYO `:** the list holds frames instead of sprites. A frame has six places of 4 bytes, one for each face, counted from the start of the frame. 0 means that there is nothing on that face.

## Open questions and notes

- Game Extractor would read a colour table as red, green, blue and inverted opacity.

## Sources

- Date: no source
- [atlantis-native, `spr.rs` for Atlantis II](https://github.com/ripleyXLR8/atlantis-native/blob/633b3c458ae64bb4a7e8552fb7580331d817e68f/crates/atlantis2-data/src/spr.rs)
- [atlantis-native, `spr.rs` for Atlantis III](https://github.com/ripleyXLR8/atlantis-native/blob/633b3c458ae64bb4a7e8552fb7580331d817e68f/crates/atlantis3-data/src/spr.rs)
- [Game Extractor, `Viewer_BF_CRYOBF_SPR_SPRCRYO.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BF_CRYOBF_SPR_SPRCRYO.java)
