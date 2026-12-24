---
id: gold-disk-animation-works
name: "Animation Works project"
also_known_as: []
kinds: ["animation"]
extensions: ["awi", "awa", "awm"]
mime_types: []
platforms: ["Windows"]
developers: ["Gold Disk Inc."]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "samples", "original software", "software that opens it", "specification"]
---

# Animation Works project

Projects of the animation program Animation Works by Gold Disk. A file holds pictures, sounds and a list of events that say what appears when and how it moves. It works a little like a simple Flash film.

## How to recognise it

The first block is called `GDAW`.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [MultimediaWiki: Gold Disk Animation](https://wiki.multimedia.cx/index.php/Gold_Disk_Animation)

## Samples

None recorded yet.

## Original software

- Animation Works (Gold Disk Inc.)

## Related formats

None known.

## Technical specification

The file is made of blocks inside blocks, each with a name of four letters. A name in capitals is followed by a size of 32 bits and holds other blocks. A name in small letters is followed by data whose length depends on the name.

The outer block `GDAW` holds `VERS` (version), `PREF` (settings, such as the size of the picture, and a small preview), `RSRC` and `SEEN`.

**`RSRC`** holds the pictures and sounds:

| Block | Meaning |
|---|---|
| `PALT` | palette; there may be several |
| `ACTR` | a figure that can move |
| `BKGD` | background |
| `RLE4`, `RLE8` | animations, probably packed as runs |
| `WIPE` | how one scene changes into the next |
| `SWND` | packed sound |

**`SEEN`** has some small blocks and then `FRAM` with the events. The names of events end with `EV`: `BKEV` for a background, `WPEV` for a change of scene. An event has its time in `wdif` and often the name of a thing in `psnm`. `PATH` is the way a figure moves.

**Small letters.** The first two say what follows:

| Start | What follows |
|---|---|
| `ps` | a byte with a length, and a text |
| `pt` | two numbers of 16 bits, such as a size or a place |
| `by`, `wd`, `dw` | a number of 8, 16 or 32 bits |
| `td` | a size of 32 bits and data, such as a palette |
| `tz` | a size of 32 bits and packed data |
| `nn` | nothing |

`nndn` ends the small blocks.

**Packed data** is one or more pieces. Each has its packed and its unpacked size (32 bits each) and is packed with the Data Compression Library by PKWARE. A picture can be cut into pieces of 14 bytes, 40 bytes, 1024 bytes and the rest, which are the parts of a BMP file.

## Open questions and notes

- The names starting with `fn` aren't understood.
- The wiki doesn't give the byte order, or say how the endings `.awi`, `.awa` and `.awm` differ. This page rests on it alone.

## Sources

- Date: no source
- Date: no source
- [MultimediaWiki: Gold Disk Animation](https://wiki.multimedia.cx/index.php/Gold_Disk_Animation)
