---
id: yafa-animation
name: "YAFA animation"
also_known_as: []
kinds: ["animation"]
extensions: ["yafa"]
mime_types: []
platforms: ["Amiga"]
developers: ["Michael Henke (Infect)", "Andreas Maschke (WK-Artworks)"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "YAFA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["software that opens it"]
---

# YAFA animation

Animations for the Amiga with up to 256 colours, or in the HAM modes with more. The file can be made small, or fast to play. It is built like other IFF files. The text by its makers dates from 26 May 1996.

## How to recognise it

`FORM` at the start and `YAFA` at offset 8

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Wildfire (Amiga) | makes and plays the files |
| [CyberYAFA 0.1 beta](http://aminet.net/package/gfx/show/cyberyafa) (Amiga, 1996), by Miguel Fides | plays only the kind with bytes and XPK, on a CyberGfx graphics card |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [YAFA-doc](https://aminet.net/package/docs/misc/YAFA-doc), by the makers: the full description

## Samples

- DATAWORLD, a show by WK-Artworks from January 1996, is a set of such files at Aminet, for example [Elements.yafa](http://aminet.net/package/demo/tp95/dw-eleme) and [Lightball.yafa](http://aminet.net/package/demo/tp95/dw-light)
- [creamed](http://aminet.net/package/pix/anim/creamed) (1998), a film clip in HAM8

None of them was opened for this page.

## Original software

- [CyberYAFA 0.1 beta](http://aminet.net/package/gfx/show/cyberyafa) (June 1996), a player only. It was not opened for this page. Wildfire was not found

## Related formats

- [IFF ANIM](../i/iff-anim.md): a similar way of storing changes

## Technical specification

From the makers' description. Numbers have the high byte first. The parts have a name of 4 letters and a length, as in all IFF files. `BODY` is the last, and the others can stand in any order.

**`INFO`** (must be there), 2 bytes each:

| Offset | Meaning |
|---|---|
| 0 | width, a multiple of 16 |
| 2 | height |
| 4 | bits for each pixel, 1 to 8 |
| 6 | speed: how many pictures of the screen each one lasts (PAL has 50 in a second) |
| 8 | number of pictures |
| 10 | 0 planes, 1 planes with XPK, 3 bytes with XPK, 4 bytes |
| 12 | flags: 1 HAM, 2 each picture has its palette, 4 only changes are stored; for these, 16 means steps of 32 pixels, else 8 means 16 pixels, else 8 pixels |

**Other parts:**

| Name | Meaning |
|---|---|
| `DRGB` | palette: number of colours (2 bytes), first colour (2 bytes), then 4 bytes each for red, green and blue. The value is in the highest byte |
| `DLTX` | how many bytes the largest stored change is longer than a whole picture (4 bytes) |
| `PROF` | where each picture ends in `BODY` (4 bytes each); needed for packed pictures |
| `TTBL` | speed for each picture (2 bytes each); 0 keeps the speed before |
| `ANNO` | remark: its true length (4 bytes) and the text |
| `BODY` | the pictures |

**Pictures.** In planes, or with one byte for each pixel (from 5 bits on). With XPK each picture is packed by itself with the library `xpkmaster`. A palette of its own follows directly after the picture in the form of `DRGB`, and is packed together with it.

**Changes.** The first two pictures are whole. The others begin with 8 places of lists of orders and 8 places of lists of data (4 bytes each), one for each plane, or 0. Pictures with one byte for each pixel are first turned into 8 planes. A plane is cut into columns of 8, 16 or 32 pixels. In the list of orders each column begins with the number of its orders; 0 means that nothing changes.

| Order | Meaning |
|---|---|
| 1–127 | leave out that many rows |
| 128–255 | (order − 128) pieces follow in the data, one for each row |
| 0 | the next byte is a number of rows; all get the same piece of data |

## Open questions and notes

The description doesn't say whether a change is made to the last picture or to the one before it. That the first two pictures are whole points to the second, as in the similar kind of IFF ANIM.

## Sources

- [Just Solve the File Format Problem: YAFA](http://fileformats.archiveteam.org/wiki/YAFA)
- [YAFA-doc](https://aminet.net/package/docs/misc/YAFA-doc)
- [CyberYAFA](http://aminet.net/package/gfx/show/cyberyafa), the text of its author
