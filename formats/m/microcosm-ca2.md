---
id: microcosm-ca2
name: "CA2 animation (Microcosm)"
also_known_as: []
kinds: ["animation"]
extensions: ["ca2"]
mime_types: []
platforms: ["DOS"]
developers: ["Psygnosis"]
first_released: "<=1994"
date_basis: "sourced limit: the date of the files on the DOS disc"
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

# CA2 animation (Microcosm)

Animations with 320 × 200 pixels and 256 colours from the game Microcosm. Each frame is stored as four parts, one for every fourth column, the way the VGA card keeps them. Each part can use one of five packings.

## How to recognise it

There is no signature. The first byte is the number of colours of the palette that follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the animation into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ca2.rs`

## Samples

- [Microcosm](https://archive.org/details/MicrocosmPsygnosis): `MICROCOSM.iso` has `.CA2` files in the folder `MCOSM/L0`

## Original software

- [Microcosm](https://archive.org/details/MicrocosmPsygnosis) (Psygnosis, DOS): CD-ROM
- [Microcosm, limited edition](https://archive.org/details/microcosm-msdos) (1994, DOS)
- [Microcosm](https://archive.org/details/microcosm-fujitsu-fm-towns-hmd-215) (March 1993, FM Towns); whether it has the same films isn't known

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file starts with the number of colours (1 byte) and the palette: **blue, red, green**, up to 255, 3 bytes for each colour. Then the frames follow:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 2 | size with these 4 bytes. 0 ends the film |
| 4 | | four parts |

The first part has the columns 3, 7, 11 and so on, the second 2, 6, 10, the third 1, 5, 9, the last 0, 4, 8. Each part starts with a byte that tells the packing, 0 to 4, and ends with an end mark of that packing. It starts at the top left and goes on from row to row.

**Important:** there are two frame buffers that are used in turn. Pixels that are skipped keep the value they had **two** frames before, not one.

In all tables "pixels" means pixels of this part.

| Byte | Packing 0 |
|---|---|
| 0, then n, then c | n pixels with colour c. If n is 0, the part ends and there is no c |
| 0x01–0x7F | skip this many pixels |
| 0x80–0xFF | 256 − byte plain pixels follow |

| Byte | Packing 1 |
|---|---|
| 0x00–0x7F | 7 pixels, one for each of the low 7 bits, the highest first. 1 is a plain pixel that follows after the byte, 0 skips one |
| 0x80–0xBF | skip 0xC0 − byte pixels |
| 0xC0 | end |
| 0xC1–0xFF | 2 colours follow. byte − 0xC0 pixels get them in turn |

| Byte | Packing 2 |
|---|---|
| 0x00–0x7F | one pixel with this colour |
| 0x81 | end |
| others | skip 256 − byte pixels |

Packing 3 reads two bytes a and b, with n = a + 256 × b:

| b | Packing 3 |
|---|---|
| 0x00–0x7F | 15 pixels as in packing 1: first the 8 bits of a, then the low 7 bits of b, each from the highest down |
| 0x80–0xBF | skip 0xC000 − n pixels |
| 0xC0 with a = 0 | end |
| other values from 0xC0 on | 2 colours follow. n − 0xC000 pixels get them in turn |

Packing 4 is like packing 1, but:

| Byte | Packing 4 |
|---|---|
| 0x80–0x9F | skip byte − 0x80 pixels |
| 0xA0–0xBF | skip (byte − 0xA0) × 160 pixels, which are 2 rows of the picture for each step |

The tool shows 10 frames in a second.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: the file list of the [DOS disc](https://archive.org/details/MicrocosmPsygnosis) gives May 1994
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
