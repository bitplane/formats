---
id: tume-map
name: "tUME map"
also_known_as: ["the Universal Map Editor"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["map"]
mime_types: []
platforms: ["DOS", "Amiga"]
developers: ["Echidna"]
first_released: "1989"
date_basis: "sourced: the old home page of Open tUME"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# tUME map

Maps of tUME, a program for building the levels of games from small tiles. A map holds rooms with layers of tiles, and also the pictures of the tiles. Its makers gave the source code away in 2000.

## How to recognise it

The file is an IFF file, like an [ILBM](../i/ilbm.md) picture: it starts with `FORM`, four bytes with the size, and `tUME`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| tUME (DOS, open source) | the editor itself, with its source in C |
| Dumptume, from the same archive (open source) | a small example that reads a map and prints what is in it |

## Documentation

All of it is inside the [archive of Open tUME](https://archive.org/details/OpentUME):

- `TUMEUSER.DOC` in `tumedocs.zip`: tUME User's Guide, 1993, by Dan Chang and Gregg A Tavares
- `RWTUME.H` and `WRITETUM.C` in `tumesrc.zip`: the parts of the file as the program knows them, and how it writes them

Also there is the [old home page of Open tUME](https://web.archive.org/web/20021010221153/http://members.aol.com:80/opentume/) (archived copy). It tells the history: Greg Marquez wrote the first version for the Amiga in 1989, and Dan Chang the one for DOS in 1991.

## Samples

Seven maps are in the archive, in `samples.zip` and `tumedemo.zip`, with the pictures of their tiles as [ILBM](../i/ilbm.md) files.

## Original software

- [Open tUME](https://archive.org/details/OpentUME) at the Internet Archive: program, source, guide and samples

Its texts, source and samples were opened for this page. The program was not run.

## Related formats

- [ILBM](../i/ilbm.md): the pictures that the tiles come from, and another kind of IFF file

## Technical specification

From the source code, and checked on the seven maps with a script. Numbers have the high byte first. A block with an odd size is followed by one byte that fills it up.

A map is a `FORM` of the type `tUME`. In it are one `FORM` of the type `ROOM` for each room, and then one `FORM` of the type `TSET` for each set of tiles.

**`DATA` of a room**: eight numbers of two bytes, then the layers, then the name of the room.

| Offset | Meaning |
|---|---|
| 0 | flags. 1 means that the layers are packed, 4 that the room is the source of a set of tiles, 8 that it is locked |
| 2 | number of the room |
| 4, 6 | width and height of the room in tiles |
| 8, 10 | width and height of a tile in pixels |
| 12 | number of layers |
| 14 | number of the layer that is the floor |

Each layer has width × height cells of four bytes:

| Size | Meaning |
|---|---|
| 1 | flags of the cell |
| 1 | number of the set of tiles. 0 means that the cell is empty |
| 2 | number of the tile, counted from 1 |

**Other blocks of a room**

| Block | Content |
|---|---|
| `USER` | four numbers of two bytes that the user can set |
| `CMNT` | a comment |
| `CMAP` | palette, red, green and blue |
| `HSVP` | the same palette as hue, saturation and brightness |
| `CYCL`, `CINF`, `CFLG` | moving colours |
| `GRID`, `GUID`, `guid`, `ZOOM` | settings of the editor's screen |

**`DATA` of a set of tiles**: its number and its flags, two bytes each. If one of the flags 300h is set, the set is made from a room, and two bytes for the width and two for the height follow. Then the name of the picture.

**`TMGX` and `TMGC`**: the pixels of the tiles. Both start with five numbers of two bytes: how many tiles, width, height, bits for each pixel, and the see-through colour. Then one tile after the other. In `TMGC` a pixel has one byte. In `TMGX` a tile has one plane after the other for each bit, with rows filled up to 16 bits.

## Open questions and notes

- How packed layers look (flag 1) is in the source code, but none of the seven maps has them
- The ending `.til` stands for pictures of tiles; the ones that were opened are plain [ILBM](../i/ilbm.md) files
- The first edition was for the Amiga. No copy was looked for

## Sources

- `TUMEUSER.DOC` in the [archive of Open tUME](https://archive.org/details/OpentUME), dated 25 August 1993
- Date: [old home page of Open tUME](https://web.archive.org/web/20021010221153/http://members.aol.com:80/opentume/)
