---
id: atari-8-bit-antic-gtia-screen-dump
name: "Atari 8-bit ANTIC / GTIA screen dump"
also_known_as: ["GR*", "Graphics 7", "Graphics 8", "Graphics 9", "Graphics 10", "Graphics 11"]
kinds: ["raster"]
extensions: ["gr7", "gr8", "gr9", "gr9p", "g9s", "sfd", "g09", "bg9", "pi9", "g10", "g11", "pic"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: ">=1979"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "GR*"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grStar"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Atari 8-bit ANTIC / GTIA screen dump

The memory of the screen of an Atari 8-bit computer, saved as it is. Many programs did this, and the extension tells which screen mode it was.

## How to recognise it

There is no signature, except for the packed files `.g9s` and `.sfd`, which start with `S101`. The length is a multiple of 40 bytes, plus the colours in some kinds. Some files have a 6-byte load header. The ArchiveTeam wiki gives these sizes: `.gr7` 3,844 bytes, `.gr8` and `.gr9` 7,680, 7,682 or 7,684, `.g10` 7,689. RECOIL also takes screens with fewer or more rows.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.gr7` | not found | up to 160 × 120, 4 colours; 4 colour bytes at the end | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.gr8`, `.pic` | not found | up to 320 × 240, 2 colours | as above |
| `.gr9` | not found | up to 80 × 240, 16 shades | as above |
| `.g9s`, `.sfd` | not found | a `.gr9` screen of 7,680 bytes, packed | as above, `DecodeG9s` |
| `.gr9p` | not found | 80 × 60 large pixels, 16 shades; 2,400 bytes | as above, `DecodeGr9p` |
| `.g09`, `.bg9` | not found | 160 × 192, 16 shades: two Graphics 9 screens side by side, 15,360 bytes. With 7,680 bytes it is one screen, 80 × 192 | as above, `DecodeG09` |
| `.pi9` | not found | 80 × 192, 16 shades: 7,680 bytes and 4, 128 or 256 more, which RECOIL leaves out. With 7,720 bytes it is an APAC picture (see below) | as above, `DecodePi9` |
| `.g10` | not found | up to 80 × 240, 9 colours; 9 colour bytes at the end | as above |
| `.g11` | not found | up to 80 × 240, 16 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all kinds, with colours when the file holds them; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGr7` to `DecodeGr9`, `DecodeG10`, `DecodeG11`
- [ArchiveTeam wiki: GR*](https://fileformats.archiveteam.org/wiki/GR%2A): endings and file sizes
- [retro-image: gaps-corpus-other.md](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/gaps-corpus-other.md): section 1 on a `.bg9` file; found by looking at the file and RECOIL's output

## Samples

- [dexvert samples: grStar](https://sembiance.com/fileFormatSamples/image/grStar/)

## Original software

None recorded yet.

## Related formats

- [Atari 8-bit screen picture (MIC, PIC, PI8)](../a/atari-8-bit-pic-mic-pi8.md): Graphics 15 and Graphics 8 with other endings
- [APAC3 (APP)](../a/apac3-app.md): rows of brightness and colour in turn, with two pictures
- [Extended DEGAS image](../e/extended-degas-image.md): another format with the ending `.pi9`

## Technical specification

From RECOIL's source. Every row has 40 bytes, from the top left. Graphics 8 uses one bit per pixel, Graphics 7 two bits and Graphics 9, 10 and 11 four bits. The upper half of a byte is the left pixel. In Graphics 9 the value is the brightness, from 0 (black) to 15.

A `.gr8` file of 7,682 bytes has two more bytes with the brightness of the paper and of the dots. Without them RECOIL draws white on black.

**`.gr9p`** has 60 rows of 40 bytes. RECOIL draws each row four lines high, so the pixels are square.

**Packed (`.g9s`, `.sfd`).** A header of 22 bytes: `S101`, the unpacked size as two bytes with the low byte first (7,680), and a table of 16 bytes. Then follow bits, the highest bit of a byte first. The first four bits are the first pixel. For each further pixel, count the ones up to a zero, at most seven, and read one more bit: twice the count plus that bit is a number in the table. The new pixel is the one before minus the table's value, keeping only the lowest four bits. The upper half of each byte comes first. The result is a plain Graphics 9 screen.

**`.g09` and `.bg9` with 15,360 bytes.** The first 7,680 bytes are the left half of the picture, the other 7,680 the right half. Each half has 192 rows of 40 bytes with 80 pixels. retro-image's notes describe a `.bg9` file with the same layout.

**`.pi9` with 7,720 bytes.** Rows with colour and rows with brightness take turns, 40 bytes each, starting with colour. There are 96 pairs. The 40 bytes left at the end aren't used. Files of the same ending with 65,024 bytes or more belong to the Atari Falcon, see [Extended DEGAS image](../e/extended-degas-image.md).

## Open questions and notes

- The date is that of the computer, not of any program that saved such files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Atari_8-bit_computers>
- Endings, file sizes and samples: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GR%2A), CC0
- [recoil: `recoil.fu` line 16528](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16528)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [retro-image: gaps-corpus-other.md](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/docs/research/gaps-corpus-other.md)
