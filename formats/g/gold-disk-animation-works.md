---
id: gold-disk-animation-works
name: "Animation Works project"
also_known_as: []
kinds: ["animation"]
extensions: ["awi", "awa", "awm"]
mime_types: []
platforms: ["Windows"]
developers: ["Gold Disk Inc."]
first_released: "<=1992"
date_basis: "sourced limit: a magazine that describes the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Animation Works project

Projects of the animation program Animation Works by Gold Disk. A file holds pictures, sounds and a list of events that say what appears when and how it moves. It works a little like a simple Flash film.

## How to recognise it

The first block is called `GDAW`.

## Versions and variants

None recorded.

## What opens it

Animation Works itself, for Windows 3.x. Its small player `awpa.exe` shows films too, and the driver for Windows (MCI) shows them in other programs. No other program is known.

## Documentation

- [MultimediaWiki: Gold Disk Animation](https://wiki.multimedia.cx/index.php/Gold_Disk_Animation)
- [Sarasota PC Monitor, October 1992](https://archive.org/details/sarasota-technology-users-group-1992-10), a review of version 1.0
- [PC Magazine, 17 March 1992](https://archive.org/details/PC-Mag-1992-03-17) and [1 August 1992](https://archive.org/details/PC-Mag-1992-08-01): the program compared with others

## Samples

- The copy linked below has `aw/tutorial/tutfin.awm` and ten more films in the archive with the MCI driver, such as `cockatoo.awm` and `dinosaur.awm`. They were not opened

## Original software

- [Animation Works 1.0](https://archive.org/details/animation-works) (Gold Disk Inc.) for Windows, with the player and the MCI driver 2.01. The files are dated April 1994

It was not opened for this page.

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
- The wiki doesn't give the byte order, or say how the endings `.awi`, `.awa` and `.awm` differ. The layout rests on it alone. The readme of version 1.0 calls `.awm` a film and `.awl` a list of films; the actors in the tutorial end in `.act`.
- In 1992 the program was sold as Animation Works Interactive.
- There was a program Animation Works for the Macintosh too. Whether it uses the same files is not known.

## Sources

- Date: [PC Magazine, 17 March 1992](https://archive.org/details/PC-Mag-1992-03-17)
- [Animation Works 1.0](https://archive.org/details/animation-works), readme and list of files
- [MultimediaWiki: Gold Disk Animation](https://wiki.multimedia.cx/index.php/Gold_Disk_Animation)
