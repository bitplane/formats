---
id: syndicate-fonts
name: "Syndicate fonts (HFNT01.DAT, HREQ.DAT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Bullfrog Productions"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering", "software that opens it"]
---

# Syndicate fonts (HFNT01.DAT, HREQ.DAT)

Two files with letters from Bullfrog's game Syndicate, in two different layouts.

## How to recognise it

Neither file has a signature; they are known by name.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Syndicate (DOS) | the game itself |

Neither the libsyndicate manual nor FreeSynd's page names a program for these two files. FreeSynd reads the letters of the menus, which are ordinary sprites (`MFNT-0`).

## Documentation

- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf) (PDF, 2007), sections 3.3 and 3.4

## Samples

- [Syndicate Plus](https://archive.org/details/msdos_Syndicate_Plus_1994): `HFNT01.DAT` (1,047 bytes) and `HREQ.DAT` (2,719 bytes) in the folder `Syndicat/SYNDICAT/DATA` of the ZIP file. Three more pairs of the same size are in other folders

## Original software

- [Syndicate Plus](https://archive.org/details/msdos_Syndicate_Plus_1994) (1994) for DOS: Syndicate with the extra part American Revolt
- [Syndicate](https://archive.org/details/syndicate-1993) (1993) for DOS, five floppy disks
- [A demo](https://archive.org/details/Syndicate_1020) (1993). Its `DATA/HREQ.DAT` has 30,720 bytes, far more than in the full game
- [GOG](https://www.gog.com/game/syndicate) still sells the game

None of them was opened for this page.

## Related formats

- [Bullfrog sprites (.dat and .tab)](../b/bullfrog-tab-sprites.md): the other letters of the game, `MFNT-0.DAT`
- [Syndicate map tiles (HBLK01.DAT)](../s/syndicate-map-tiles.md): its map tiles

## Technical specification

Numbers have their low byte first unless stated.

**`HFNT01.DAT`, one bit for each pixel**

The file starts with 128 entries of 5 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place of the letter, counted from the end of the table |
| 2 | 1 | width |
| 3 | 1 | height |
| 4 | 1 | distance from the top of the line |

A row takes 1 byte if the width is below 8, and 2 bytes if it is 8 or more. The highest bit of the first byte is the pixel on the left.

**`HREQ.DAT`, 16 colours**

The manual gives the letters as 8 wide and 16 high. Each entry is a number of rows, 16 bytes each, and then 16 spare bytes. A row is four groups of 4 bytes, which hold bits 0, 1, 2 and 3 of the colours. There are no marks for clear pixels.

## Open questions and notes

- The manual says that its reading of `HREQ.DAT` is about 75% complete. A row of 16 bytes has room for 32 pixels of 4 bits, while the text says 8 wide. This doesn't fit.
- The author wasn't sure what `HFNT01.DAT` is used for.

## Sources

- [Wikipedia: Syndicate](https://en.wikipedia.org/wiki/Syndicate_%281993_video_game%29) (2 July 1993)
- Names and sizes of the files: the list of files of [Syndicate Plus](https://archive.org/details/msdos_Syndicate_Plus_1994)
- [libsyndicate manual](https://icculus.org/projects/libsyndicate/libsyndicate.pdf)
