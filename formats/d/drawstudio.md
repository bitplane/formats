---
id: drawstudio
name: "DrawStudio"
also_known_as: []
kinds: ["vector"]
extensions: ["dsdr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Graham Dean", "Andy Dean", "LH Publishing"]
first_released: "<=1996"
date_basis: "sourced limit: the demo's introduction, dated November 1996, says the program is on sale"
registry_ids:
  just_solve: "DrawStudio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drawStudio"]
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering"]
---

# DrawStudio

Drawings from DrawStudio, a vector drawing program for the Amiga. It was written by Graham and Andy Dean, who also made ImageStudio, and was published in the UK by LH Publishing. The files can have several pages, and hold curves, text, gradients, patterns, bitmaps and see-through colours.

## How to recognise it

An [IFF](https://fileformats.archiveteam.org/wiki/IFF) file of the type `DSDR`: it begins with `FORM`, a 4-byte size, then `DSDR`.

| Kind | Extension | What follows `DSDR` |
|---|---|---|
| Drawing | `.dsdr` | `PREF` |
| List of gradients | none | `GRDL` |

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1.0.1, 1.0.2 | not found | |
| 1.1.0 | January 1997 or before | Accented letters in text; German version |
| 1.1.1 | 1997 or before | Corrections |
| 2.0.0 | 1997 | 24-bit screens and printing |
| 2.0.0 Lite | August 1997 | Given away on a magazine's cover disc. It saves drawings, but has no text on a curve, PostScript or 24-bit export |

These are versions of the program, from its [update files on Aminet](https://aminet.net/search?query=drawstudio). The files do not say which version wrote them, and no difference in layout was seen between the drawings looked at.

## What opens it

| Program | What it does |
|---|---|
| DrawStudio (Amiga, closed) | the original program; also saves PostScript and bitmaps |
| dexvert | identifies only |

No open reader was found. The layout below should be enough to write one.

## Documentation

None from the makers was found. The layout below was worked out for this page.

## Samples

- [Two drawings by a user](https://aminet.net/package/pix/eps/DS_picts), 1997, on Aminet
- [The demo](https://aminet.net/package/gfx/edit/DrawStudioNON) has three drawings and a list of gradients. One of the drawings has nine pages and five bitmaps.
- [Label templates 1](https://aminet.net/package/text/print/DSLT01) and [2](https://aminet.net/package/text/print/DSLT02) on Aminet (not opened)
- [dexvert samples: drawStudio](https://sembiance.com/fileFormatSamples/image/drawStudio/)

## Original software

- [DrawStudio](https://archive.org/details/drawSTUDIO) (1997) for the Amiga, on archive.org
- Demo of version 2.0.0 on Aminet, for processors [with](https://aminet.net/package/gfx/edit/DrawStudioFPU) and [without](https://aminet.net/package/gfx/edit/DrawStudioNON) a floating point unit. It opens files, but cannot save or print.

- [DrawStudio Lite](https://discmaster.textfiles.com/browse/1080/amigaformatcd28.iso/-seriously_amiga-/commercial/drawstudio_lite) on the cover disc of Amiga Format 28, at DiscMaster. It can save.

## Related formats

- [DR2D](../d/dr2d.md): DrawStudio imports it but does not export it
- [Professional Draw](../p/professional-draw.md): a [script](https://aminet.net/package/util/rexx/DSImportClip) brings its clips into DrawStudio
- [DesignWorks drawing](../d/designworks-drawing.md): another Amiga drawing format

## Technical specification

Worked out from six drawings and one list of gradients, with the names of features taken from the demo's language file. As a check, all six were drawn from this layout and gave complete pictures. They were not compared with what DrawStudio itself shows, so treat anything marked **?** as a guess. Arcs, round corners and text sizes were checked by drawing them in DrawStudio Lite 2.0.0 with known values and reading the file it saved.

Numbers are big-endian. Nothing is compressed. Lengths are in points (72 to the inch), from the top left corner, with y pointing down. Colours are 3 bytes for red, green and blue, then 1 byte for how solid the colour is, from 0 to 100.

Names are padded with whatever was left in memory, so read them only up to the first zero byte.

### Order of the parts

    PREF PRJV BTMP* COLL PATL GRDL [BMPL] ATTH ...     settings and lists
    (PAGE LAYR object*)*                               the pages

    object: OBJH ATTH [pen] [fill] [TXAT] [ENDL] [ENDR] [TRPN] [TRPT] [SCPN] [OBJD] BBOX

**The first object is the one on top**, so draw them from last to first. An object of type 1 is a group: its members follow it, up to an empty `GRPE` part. Groups can hold groups. An object without a pen has no outline, and one without a fill is not filled.

### Settings and lists

| Part | What it holds |
|---|---|
| `PREF` | settings, by name, such as `GRID.XSIZE` |
| `PRJV` | the area on screen: 4 doubles |
| `COLL` | u32 count, then for each colour 4 bytes and a 32-byte name |
| `PATL` | u32 count, then for each pattern 8 bytes of 8×8 pixels, two colours of 3 bytes, two solidities, and a 32-byte name |
| `GRDL` | u32 count, then 108 bytes for each gradient, below |
| `BTMP` | a bitmap, below |
| `BMPL` | a list of bitmap fills |
| `PAGE` | 16-byte name, width and height as doubles, a byte that is 1 for landscape, and one left over from memory. The width and height are already swapped for landscape. The program accepts a part of another size, and then writes `Page ` over the start of the name |
| `LAYR` | 16-byte name, u32 state: 0 shown, 1 greyed, 2 hidden; u32 1 if this is the current layer |

The settings end with an `ATTH` part and the same parts that follow it in an object. These seem to be the choices for the next new object **?**

### Objects

`OBJH` has 52 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 16 | name, such as `BEZIER.0` |
| 16 | 4 | type: 1 group, 2 line, 3 ellipse, 4 curve, 5 text, 6 arc, 7 bitmap, 8 rectangle, 9 rectangle with round corners |
| 20 | 4 | flags: 1 the path is closed; 2 text that was still being typed when the file was saved, often empty; 4 a bitmap with see-through ticked |
| 24 | 8 | angle in degrees, clockwise, as a double |
| 32 | 16 | scale across and down, as doubles |
| 48 | 4 | which of the nine handles the program's window measures from, 0 to 8. It does not affect the picture |

The angle and scale have already been applied to the points of a path and to the size of an ellipse or bitmap. Text, ellipses and bitmaps still need the angle, and text also needs the scale. The name shows how an object began: a rectangle that was bent has the type of a curve.

| Part | What it holds |
|---|---|
| `TRPN` | u32 count, then x and y as 4-byte floats for each point. DrawStudio also reads doubles here, which it knows by the size of the part, but no file with them has been seen |
| `TRPT` | u32 count, then a byte for each corner, below |
| `SCPN` | u32 1, then two doubles: the radii of an ellipse or arc, or the width and height of a bitmap. The one point in `TRPN` is the centre |
| `BBOX` | left, top, right and bottom as doubles |
| `OBJD` | text, with lines split by byte 13 and a zero at the end; the 4-byte number of a bitmap; the start and end angles of an arc in degrees, as doubles; or the corner radius of a round-cornered rectangle, as a double |
| `TXAT` | 72-byte name of the font, a double that is always 1, a byte for alignment (0 left, 1 centre **?**), a zero byte, then the size and the line spacing as doubles |

Fonts are Adobe Type 1, and are not in the file. Text on a curve is saved as one turned text object for each letter.

Each byte in `TRPT` says what follows a corner: 1 is a straight line, 2 a Bézier curve, 3 the end of one part of the shape, such as the outside of a letter with a hole, and 0 the end of it all. A 2 takes three points: the corner and two handles. The others take one. In 8 of 552 paths there is one point more than this, which can be ignored. Fills are even-odd.

### Lines and fills

`ATTH` has 24 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 8 | width of the line, as a double |
| 8 | 8 | length of the dash pattern in points, as a double |
| 16 | 4 | dash pattern: 16 bits, the highest first, each 1/16 of that length. 1 is drawn, and `FFFF` is a solid line |
| 20 | 4 | how corners are joined: 0 butt, 1 miter, 2 bevel, 3 round. The program's windows do not offer 0 |

The patterns the program offers are `AAAA`, `EEEE`, `8888` and `FF18`, each 72 or 144 points long.

The last letter of these parts is `P` for the pen or `F` for the fill:

| Part | What it holds |
|---|---|
| `COLP`, `COLF` | one colour, 4 bytes |
| `PATF` | 8×8 pattern in 8 bytes, then two colours of 4 bytes |
| `GRDP`, `GRDF` | a gradient, below |
| `BMPP`, `BMPF` | u32 number of a bitmap, u32 1 or 0, then two u32 for its size in dots per inch **?** |
| `ENDL`, `ENDR` | 16-byte name of the shape at the start or end of a line, below. Without one the end is flat |

The shapes for the ends of lines are built into the program, so the file only has their names. Each is a filled path whose line points along x, and the numbers were read from its code. How they grow with the width of the line is not checked yet **?**

| Name | Length | Path |
|---|---|---|
| `Round cap` | 1 | (0,-1) curve (0.5,-1) (1,-0.5) (1,0) curve (1,0.5) (0.5,1) (0,1) |
| `Standard` | 13.5 | (0,-4.5) (13.5,0) (0,4.5) |
| `Thin` | 13.5 | (0,-3) (13.5,0) (0,3) |
| `Large` | 10.5 | (0,-6) (10.5,0) (0,6) |
| `Rnd standard` | 13.5 | (0,-1.5) curve (0.6,-3) (1.5,-4.5) (1.5,-4.5), (13.5,0) (1.5,4.5) curve (1.5,4.5) (0.6,3) (0,1.5) |
| `Dimension` | 15 | (0,-4.5) (13.5,0) (13.5,-9) (15,-9) (15,9) (13.5,9) (13.5,0) (0,4.5) (0,0) |
| `Pointer` | 13.5 | (0,-1.5) (-3,-4.5) (13.5,0) (-3,4.5) (0,1.5) |
| `Straight side` | 6 | (0,-1.5) (-3,-4.5) (1.5,-4.5) (6,0) (1.5,4.5) (-3,4.5) (0,1.5) |
| `Double standard` | 27 | (0,-4.5) (13.5,0) (13.5,-4.5) (27,0) (13.5,4.5) (13.5,0) (0,4.5) |
| `Circle` | 4.5 | a circle around (0,0) with a radius of 4.5 |

A gradient in an object has seven u32, then a colour of 4 bytes for each step:

| Byte | Meaning |
|---|---|
| 0 | type: 0 linear, 1 radial, 2 spherical, 3 circular **?** |
| 4 | angle in degrees |
| 8, 12 | how far the centre is moved across and down, in percent, signed |
| 16 | speed: 0 constant, 1 accelerating, 2 decelerating, 3 dual blend **?** |
| 20 | how colours are mixed: 0 RGB, 1 HSV1, 2 HSV2, 3 step **?** |
| 24 | number of colours |

The program's language file has these names in this order, but which number goes with which name was not tested, except that 0 is linear.

In `GRDL` a gradient has the same values in less space: u8 type, u8 0, u16 angle, two s16 for the centre, 16 colours of 3 bytes, 16 solidities of 1 byte, u16 number of colours, u8 speed, u8 mixing, and a 32-byte name.

### Bitmaps

`BTMP` has a header of 48 bytes, then the palette and the pixels, with no padding:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 16 | name |
| 16 | 4 | number, which objects and fills use to refer to it |
| 20 | 4 | 0 for one bit a pixel, 1 for 8 bits with a palette, 2 for 24-bit colour |
| 24 | 8 | width and height |
| 36 | 4 | dots per inch |
| 44 | 4 | number of colours in the palette, each 3 bytes |

## Open questions and notes

- The parts marked **?** above could be settled by opening changed files in the demo.
- Which colour a see-through bitmap leaves out is not known yet.

## Sources

- The meaning of `ATTH`, `LAYR`, flags, ends of lines and doubles in `TRPN`: the code of DrawStudio Lite 2.0.0, disassembled, and 159 drawings on DiscMaster
- Date: [the demo](https://aminet.net/package/gfx/edit/DrawStudioNON) on Aminet; its introduction is dated 11 November 1996
- Layout: the drawings in the [demo](https://aminet.net/package/gfx/edit/DrawStudioNON) and in [DS_picts](https://aminet.net/package/pix/eps/DS_picts), and one from [dexvert's samples](https://sembiance.com/fileFormatSamples/image/drawStudio/), read on 23 December 2026
- Makers and versions: [readme of the demo](https://aminet.net/package/gfx/edit/DrawStudioFPU) and the readme files of the updates [1.1.0](https://aminet.net/package/gfx/edit/ds101110) and [1.1.1](https://aminet.net/package/gfx/edit/ds101111)
- Import and export: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DrawStudio), CC0
- [dexvert: `src/format/image/drawStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drawStudio.js)
- <https://archive.org/details/drawSTUDIO>
- [DrawStudio's features](https://discmaster.textfiles.com/file/272/Mecomp-CD.iso/amiga/websites/drawstudio/dsfeatur.html?html=true) (on DiscMaster, from the ArchiveTeam wiki; not checked)
