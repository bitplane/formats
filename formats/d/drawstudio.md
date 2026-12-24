---
id: drawstudio
name: "DrawStudio"
also_known_as: []
kinds: ["vector"]
extensions: ["dsdr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Graham Dean", "Andy Dean", "LH Publishing"]
first_released: "1996"
date_basis: "sourced: CU Amiga says it was released in September 1996"
registry_ids:
  just_solve: "DrawStudio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drawStudio"]
opened_by: "library"
status: researched
needs: []
---

# DrawStudio

Drawings from DrawStudio, a vector drawing program for the Amiga. It was written by Graham and Andy Dean, who also made ImageStudio, and was published in the UK by LH Publishing. The files can have several pages, and hold curves, text, gradients, patterns, bitmaps and see-through colours.

## How to recognise it

An [IFF](https://fileformats.archiveteam.org/wiki/IFF) file of the type `DSDR`: it begins with `FORM`, a 4-byte size, then `DSDR`.

| Kind | Extension | What follows `DSDR` |
|---|---|---|
| Drawing | `.dsdr` | `PREF` |
| List of colours | none | `COLL` |
| List of patterns | none | `PATL` |
| List of gradients | none | `GRDL` |

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1.0.1, 1.0.2 | not found | |
| 1.1.0 | January 1997 or before | Accented letters in text; German version |
| 1.1.1 | 1997 or before | Corrections |
| 2.0.0 | May 1997 | 24-bit screens and printing |
| 2.0.0 Lite | August 1997 | Given away on magazine cover discs, among them CU Amiga's in October 1997. It saves drawings, but has no text on a curve, PostScript or 24-bit export |

These are versions of the program, from its [update files on Aminet](https://aminet.net/search?query=drawstudio). The files do not say which version wrote them, and no difference in layout was seen between the drawings looked at.

## What opens it

| Program | What it does |
|---|---|
| [pillow-drawstudio](https://pypi.org/project/pillow-drawstudio/) (Pillow plugin) | draws every page. It needs the fonts to draw the text as it was, and does not write the format |
| DrawStudio (Amiga, closed) | the original program; also saves PostScript and bitmaps |
| dexvert | identifies only |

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
- The same on the [cover CD of CU Amiga](https://archive.org/details/cu-amiga-super-cd-rom-16) for November 1997, on archive.org. The copy there has not been tried.

## Related formats

- [DR2D](../d/dr2d.md): DrawStudio imports it but does not export it
- [Professional Draw](../p/professional-draw.md): a [script](https://aminet.net/package/util/rexx/DSImportClip) brings its clips into DrawStudio
- [DesignWorks drawing](../d/designworks-drawing.md): another Amiga drawing format

## Technical specification

Worked out from real drawings and from the code of DrawStudio Lite 2.0.0. It was then checked by writing new drawings from this layout, with every kind of object, line and fill in them, opening them in DrawStudio Lite and comparing the bitmaps it exported. Blending was checked in its greyscale exports, because its 8-bit colour ones leave out see-through effects.

Numbers are big-endian. Nothing is compressed. Lengths are in points (72 to the inch), from the top left corner, with y pointing down. Colours are 3 bytes for red, green and blue, then 1 byte for how solid the colour is, from 0 to 100. See-through colours are mixed evenly with what is behind them, and an object's outline is drawn over its fill.

Names are padded with whatever was left in memory, so read them only up to the first zero byte.

### Order of the parts

    PREF PRJV BTMP* COLL PATL GRDL [BMPL] ATTH ...     settings and lists
    (PAGE LAYR object*)*                               the pages

    object: OBJH ATTH [pen] [fill] [TXAT] [ENDL] [ENDR] [TRPN] [TRPT] [SCPN] [OBJD] BBOX

**The first object is the one on top, and so is the first layer**, so draw them from last to first. An object of type 1 is a group: its members follow it, up to an empty `GRPE` part. Groups can hold groups. A group can have a pen, a fill, dashes and an angle of its own, but they are ignored. **A group whose `BBOX` is inside out is not drawn, nor is anything in it.** This happens when a group has an empty group inside: the left and top are then 1e300 and the right and bottom -1e300. One real drawing hides a balloon this way. An object without a pen has no outline, and one without a fill is not filled.

DrawStudio skips parts it does not know. It refuses to open a file that ends too early. In 3 of 159 real files, all copies of one drawing, a text object has a position that is not a number.

### Settings and lists

| Part | What it holds |
|---|---|
| `PREF` | settings, by name, such as `GRID.XSIZE` |
| `PRJV` | the area on screen: 4 doubles |
| `COLL` | u32 count, then for each colour 4 bytes and a 32-byte name |
| `PATL` | u32 count, then for each pattern 8 bytes of 8×8 pixels, two colours of 3 bytes, two solidities, and a 32-byte name |
| `GRDL` | u32 count, then 108 bytes for each gradient, below |
| `BTMP` | a bitmap, below |
| `BMPL` | u32 count, then 48 bytes for each named bitmap fill: a 32-byte name, then the same four u32 as in `BMPF`, below |
| `PAGE` | 16-byte name, width and height as doubles, a byte that is 1 for landscape, and one left over from memory. The width and height are already swapped for landscape. The program accepts a part of another size, and then writes `Page ` over the start of the name |
| `LAYR` | 16-byte name, u32 state: 0 shown, 1 greyed, 2 hidden; u32 1 if this is the current layer. When a page is exported, hidden layers are left out. Greyed ones are drawn with their colours at 30% on white, but still hide what is behind them. In them, a placed bitmap is a pale box with a cross in it, and a bitmap fill is not made pale |

The settings end with an `ATTH` part and the same parts that follow it in an object. They are the choices for the next new object, and do not affect the ones in the file.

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

The angle and scale have already been applied to the points of a path, and the scale to the size of an ellipse, a bitmap or text. Ellipses, arcs, bitmaps and text still need the angle. A curve's angle does not turn its fill either. The only other use of the scale is its sign: when it is negative, text is mirrored about its starting point, and a bitmap about its centre, before it is turned. No file with a mirrored bitmap has been seen, and DrawStudio Lite mirrors one left to right even when the negative scale is the one down. The name shows how an object began: a rectangle that was bent has the type of a curve.

| Part | What it holds |
|---|---|
| `TRPN` | u32 count, then x and y as 4-byte floats for each point. DrawStudio also reads doubles here, which it knows by the size of the part, but no file with them has been seen |
| `TRPT` | u32 count, then a byte for each corner, below |
| `SCPN` | u32 1, then two doubles: the radii of an ellipse or arc, or the width and height of a bitmap. The one point in `TRPN` is the centre |
| `BBOX` | left, top, right and bottom as doubles |
| `OBJD` | text, with lines split by byte 13 and a zero at the end; the 4-byte number of a bitmap; the start and end angles of an arc in degrees, as doubles; or the corner radius of a round-cornered rectangle, as a double |
| `TXAT` | 72-byte name of the font, a double that is always 1 and changes nothing, a byte for alignment (0 left, 1 centre, 2 right), a zero byte, then two sizes as doubles: across and down. Lines are as far apart as the second one |

Fonts are Adobe Type 1, and are not in the file. When a font is missing or its name is empty, the program uses its default font. The point in `TRPN` is on the baseline of the first line, at the left, centre or right of the text. **Text is only filled**: most text in real files has a pen, but the program does not draw an outline with it. Text on a curve is saved as one turned text object for each letter.

Characters are looked up in the font by their PostScript names, following `ISOLatin1Encoding`. That makes byte 45, the hyphen, a `minus`, and byte 39 a `quoteright`. A character the font does not have is left out and takes no space, so hyphens vanish in fonts without a `minus`. A tab is drawn as a space. The default font seems to be the first in the program's list, `Aachen-Bold` in DrawStudio Lite.

An arc is drawn clockwise from its start angle to its end angle, and 0 is at the top. Its fill is closed by a straight line between its ends.

Each byte in `TRPT` says what follows a corner: 1 is a straight line, 2 a Bézier curve, 3 the end of one part of the shape, such as the outside of a letter with a hole, and 0 the end of it all. A 2 takes three points: the corner and two handles. The others take one. In 8 of 552 paths there is one point more than this, which can be ignored. Fills are even-odd.

### Lines and fills

`ATTH` has 24 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 8 | width of the line, as a double |
| 8 | 8 | length of the dash pattern in points, as a double |
| 16 | 4 | dash pattern: 16 bits, the highest first, each 1/16 of that length. 1 is drawn, and `FFFF` is a solid line |
| 20 | 4 | how corners are joined: 0 butt, 1 miter, 2 bevel, 3 round. The program's windows do not offer 0 |

Dashes start at the first point. On an ellipse they start at the top and go anticlockwise, before it is turned.

The outline is painted as one area, so a see-through line is no darker where it crosses itself. Gradients and bitmaps in a pen spread over the box around the object with the width of the line included.

The patterns the program offers are `AAAA`, `EEEE`, `8888` and `FF18`, each 72 or 144 points long.

The last letter of these parts is `P` for the pen or `F` for the fill:

| Part | What it holds |
|---|---|
| `COLP`, `COLF` | one colour, 4 bytes |
| `PATP`, `PATF` | 8×8 pattern in 8 bytes, then two colours of 4 bytes. It repeats from the corner of the page, not of the object. DrawStudio draws it at one pixel for each pixel of the picture it exports, whatever the resolution |
| `GRDP`, `GRDF` | a gradient, below |
| `BMPP`, `BMPF` | u32 number of a bitmap; u32 0 to stretch it over the box around the object, or 1 to repeat it from the top left corner of that box; then two u32 for its size when repeated, in dots per inch across and down. DrawStudio rounds the repeated size down to a whole number of pixels in the picture it exports. It can lose one more: a bitmap of 64 pixels at 72 DPI was repeated every 63 pixels in a 72 DPI export |
| `ENDL`, `ENDR` | 16-byte name of the shape at the start or end of a line, below. Without one the end is flat |

The shapes for the ends of lines are built into the program, so the file only has their names. Each is a filled path whose line points along x, and the numbers were read from its code. Multiply them by half the width of the line, or by 0.667 when the line is thinner than 1.333 points. The tip is at the end of the path, and the line itself is made shorter by the length of the shape. An unknown name gives a flat end.

Only open lines, curves and arcs have ends. When a shape has several parts, the start goes on the first part and the end on the last. An end that is longer than the straight segment it goes on is left off, and so are both ends of a single straight line that is too short for the two together. An arc that covers an exact number of quarter turns gets no shape at its end.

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
| 0 | type: 0 linear, 1 radial, 2 spherical, 3 circular |
| 4 | angle in degrees, clockwise. At 0 a linear gradient starts at the bottom and a circular one at the top. The other two do not use it |
| 8, 12 | how far the centre is moved across and down, signed. At 100 it moves by 3/8 of the width or height of the box. Linear gradients do not use it |
| 16 | speed: 0 constant, 1 accelerating, 2 decelerating, 3 dual blend |
| 20 | how colours are mixed: 0 RGB, 1 HSV1, 2 HSV2, 3 step |
| 24 | number of colours. DrawStudio reads no more than 16 |

Gradients fill the box around the object, and do not turn with it. Each point gets a position from 0 to 1:

| Type | Position |
|---|---|
| linear | along the angle, from the first corner of the box that it reaches to the last |
| radial | distance from the centre, divided by the distance to the farthest corner |
| spherical | the same, squared |
| circular | how far the direction from the centre is turned from the angle, either way, divided by 180° |

The speed then changes a position `p`: accelerating to `p²`, decelerating to `1-(1-p)²`. For `n` colours, the colour is number `p × (n-1)`, counting from 0. Dual blend first makes a longer list: all the colours, then all of them again but the last.

Between two colours, RGB mixes them evenly, along with how solid they are. HSV1 mixes hue, saturation and value, going the short way round the colour wheel, and HSV2 does the same the long way round. Step takes the nearer colour without mixing.

These rules were compared with gradients exported by DrawStudio Lite, and gave the same colour at 99.5% of 41,000 points. The rest were next to the edges between colours.

In `GRDL` a gradient has the same values in less space: u8 type, u8 0, u16 angle, two s16 for the centre, 16 colours of 3 bytes, 16 solidities of 1 byte, u16 number of colours, u8 speed, u8 mixing, and a 32-byte name.

### Bitmaps

`BTMP` has a header of 48 bytes, then the palette and the pixels, with no padding:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 16 | name |
| 16 | 4 | number, which objects and fills use to refer to it |
| 20 | 4 | 0 for one bit a pixel, 1 for 8 bits with a palette, 2 for 24-bit colour |
| 24 | 8 | width and height |
| 32 | 4 | always 0 |
| 36 | 4 | dots per inch |
| 40 | 4 | 1 if new copies of it start as see-through. Each copy has its own flag in `OBJH` |
| 44 | 4 | number of colours in the palette, each 3 bytes |

A bitmap with the see-through flag leaves out colour 0 of its palette, or white if it is 24-bit.

## Open questions and notes

- CU Amiga wrote in 1997 that the converter MetaView would soon support this format. Whether it ever did was not checked.
- When an object sticks out of the page, DrawStudio Lite shrinks the page it exports so that everything fits. It scales both ways by the same amount, and puts the top left corner of everything at the top left of the picture. Objects that cannot be seen count too, such as a space in a huge size.
- The values in `ATTH`, and in the fill of a placed bitmap, are sometimes left over from memory. This was only seen where they are not used.
- Its exports have outlines one pixel too wide, starting one pixel too far up and left. This was the same at 72 and 144 DPI, so it is probably rounding. The dashes of a thick line are about a pixel longer too.
- If the page is not a whole number of pixels, the last row and column of an export can be left white, even where the drawing reaches the edge.
- In 8-bit colour, on screen and in exports, DrawStudio draws see-through colours as solid. In greyscale and 24-bit colour it blends them.

## Sources

- The meaning of `ATTH`, `LAYR`, flags, ends of lines and doubles in `TRPN`: the code of DrawStudio Lite 2.0.0, disassembled, and 159 drawings on DiscMaster
- Dates: [CU Amiga 93](https://archive.org/details/cuamiga-magazine-093), November 1997, and the [makers' news page, archived 1999](https://web.archive.org/web/19991114125241/http://www.ajdean.demon.co.uk/studio/dsnews.html)
- Gradients, blending, bitmap fills, see-through bitmaps, layers, arcs, text sizes and ends of lines: our own test drawings, opened in DrawStudio Lite 2.0.0 and exported as bitmaps on 23 December 2026. So were dashes, patterns, groups, greyed layers and how characters are looked up
- Groups that are not drawn, pages that shrink and repeated bitmaps: over 200 pages of real drawings exported by DrawStudio Lite 2.0.0 on 23 December 2026, and compared with a reader written from this page
- Layout: the drawings in the [demo](https://aminet.net/package/gfx/edit/DrawStudioNON) and in [DS_picts](https://aminet.net/package/pix/eps/DS_picts), and one from [dexvert's samples](https://sembiance.com/fileFormatSamples/image/drawStudio/), read on 23 December 2026
- Makers and versions: [readme of the demo](https://aminet.net/package/gfx/edit/DrawStudioFPU) and the readme files of the updates [1.1.0](https://aminet.net/package/gfx/edit/ds101110) and [1.1.1](https://aminet.net/package/gfx/edit/ds101111)
- Import and export: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DrawStudio), CC0
- [dexvert: `src/format/image/drawStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drawStudio.js)
- <https://archive.org/details/drawSTUDIO>
- [DrawStudio's features](https://discmaster.textfiles.com/file/272/Mecomp-CD.iso/amiga/websites/drawstudio/dsfeatur.html?html=true) (on DiscMaster, from the ArchiveTeam wiki; not checked)
