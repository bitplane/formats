---
id: mtcad-drawing
name: "MTcad drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dra", "par"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer"]
---

# MTcad drawing

Flat drawings from MTcad, a Japanese shareware CAD program for Windows. `.DRA` is a drawing and `.PAR` a part to place in other drawings. Both have the same layout: a header, then records of 27 bytes.

## How to recognise it

The first byte is 5, the version of the format. The second is 0 to 3 and says which blocks come before the records:

| Second byte | Small picture | Layer names | Records begin at |
|---|---|---|---|
| 0 | no | no | 0x400 |
| 1 | no | yes | 0x1D80 |
| 2 | yes | no | 0x1786 |
| 3 | yes | yes | 0x3106 |

From there to the end, the size of the file is a multiple of 27.

## Versions and variants

Files from before MTcad 2.1 begin with 4. The manual gives their header, but not their records. No sample was seen.

## What opens it

MTcad. No open reader was found.

## Documentation

The manual that comes with MTcad (`MTCW.TXT`, in Japanese) lists the C structures of the file in its fifth appendix.

## Samples

- 85 drawings that illustrate the manual, and 24 more examples and parts, in [MTcad 2.22](https://discmaster.textfiles.com/search?q=mtcw222) on DiscMaster

## Original software

- [MTcad 2.22](https://discmaster.textfiles.com/search?q=mtcw222) on DiscMaster
- The history in the manual begins with Xcad 0.70 for the PC-98 in August 1992. It became MTcad 1.0 for Windows 3.1 in October 1995. The format of Xcad was not seen. That Xcad has nothing to do with X-CAD for the Amiga.

## Related formats

None known.

## Technical specification

The names of the fields are from the manual, and the layout was checked against the samples: all 109 files divide into whole records, 36,619 objects in all, and the eight that were drawn look right. Then 28 drawings and parts with known contents were made in MTcad 2.22 for this page. Their 400 lines, circles, arcs and points on layers that are shown agree with the DXF that the program wrote. The program was not taken apart.

Numbers are little-endian. Coordinates are i32, with y going up. Text is Shift JIS.

**Coordinates are the real size.** One step is 10^(unit - precision) mm, with the two bytes from the header. The scale is only for the sheet: the same drawing at 1:100, 1:50 and 2:1 differs in nothing else.

### Header

| Offset | Type | Contents |
|---|---|---|
| 0 | u8 | version, 5 |
| 1 | u8 | bit 0: layer names follow, bit 1: a small picture follows |
| 2 | 40 bytes | comment |
| 42 | 3 u8, u16 | colour, line type, layer and group for new objects |
| 47 | 32 bytes | one bit for each of the 256 layers: shown |
| 79 | 32 bytes | the same: locked |
| 111 | 32 bytes | the same: points on it can **not** be picked. All 0 as a rule |
| 143 | 4 i32 | part of the drawing on the screen: smallest x and y, largest x and y |
| 159 | i32 | scale, the 100 of 1:100. Negative for enlargements: 2:1 is -2. One sample has -1 for 1:1 |
| 163 | u8 | unit: 0 mm, 1 cm, 3 m. No 2 was seen |
| 164 | u8 | precision: 0 to 4 for 1, 0.1, 0.01, 0.001 and 0.0001 of the unit |
| 165 | u8 | size of the drawing in bits 0 to 3 and of the print in bits 4 to 6: 0 to 4 for A0 to A4, 5 for B4, 6 for B5. Bit 7: upright |
| 166 | 15 bytes | settings for dimensions |
| 181 | 8 × 29 bytes | drawings to show under this one: 19 bytes of name, u8 shown, u8 can be picked, 2 i32 offset |

The rest up to 0x400 is free. Unused parts of a name can hold scraps of an older one.

The small picture is a whole BMP file of 112 × 84 pixels in 16 colours, in a block of 4,998 bytes.

The layer block has 6,528 bytes: 256 names of 19 bytes; 32 bytes that say which groups of layers are switched on, a byte for each; for each of 32 groups, 32 bytes with a bit for each layer; and 32 names of 19 bytes for the groups. So a layer can be in several groups.

### Records

| Offset | Type | Contents |
|---|---|---|
| 0 | u8 | kind: 0 line, 1 circle or arc, 2 text and others, 3 goes with the record before |
| 1 | 5 i32 | depends on the kind |
| 21 | u8 | colour: 1 blue, 2 green, 3 cyan, 4 red, 5 magenta, 6 yellow, 7 white. 8 to 15 are set in the program and aren't in the file |
| 22 | u8 | line type: 0 solid, 1 dotted, 2 dashed, 3 chain, 4 chain with two dots. In texts it can be a scrap with no meaning |
| 23 | u8 | layer |
| 24 | u16 | group |
| 26 | u8 | 1 if deleted. It is 0 in all samples |

- A line has x1, y1, x2, y2. The last number is not used.
- A circle or arc has the centre, the radius, and the start and end in millionths of a degree. A full circle goes from 0 to 360,000,000. Arcs run anticlockwise, and one from 90 to 0 degrees is three quarters of a circle. A radius of 0 makes a point.
- Curves, ellipses, hatching and dimensions are stored as lines, arcs and texts. Only their group number holds them together, and nothing says what the group is.
- **Layer 255 can hold helper lines.** The program puts them there for each ellipse and free curve, dotted and in the same group, and hides the layer in the header. A reader has to look at the bits at 47, or they will show. They are useful too: the two lines of an ellipse are its axes, and those of a curve join the points that were clicked. The user can put normal things on this layer as well.

A record of kind 2 has x, y, two sizes and the angle. In text, the first size is the width of a letter and the second the height. At least two records of kind 3 follow. The first says what the object is:

| Offset | Type | Contents |
|---|---|---|
| 1 | i32 | space between letters |
| 5 | u16 | number of characters |
| 7 | u8 | bits 0 to 3: which point of the box is at x and y, from 0 to 8, in the order bottom, middle, top, first at the left, then in the middle, then at the right. Bits 4 and 5: 1 for upright Japanese writing, see below |
| 8 | u8 | font |
| 9 | u8 | 0 text, 1 copy of a group, 2 linked drawing, 3 linked text file, 4 bitmap |
| 10 | 2 i32 | width and height of the whole object, 0 in a text |
| 18 | u16 | number of lines |

**Text** follows as u16, 13 in each record, up to the number of characters. A Japanese character has its first byte in the high half. The text `%TSTMP%` stands for the time of printing. One sample has a record of kind 3 left over after its text, so skip any that are too many.

The bit for upright writing only turns each letter a quarter to the left. The text still runs along its angle, so at 0 degrees it goes to the right with its letters lying down. Normal upright writing has the bit and an angle of 270 degrees, as in 28 of the 42 texts with it in the samples.

Whether a Latin letter is as wide as a Japanese one or half as wide is a setting of the program, and it isn't in the file. In the DXF made for this page they are equal, and the box around a text is the width times the number of letters.

**A copy** shows a group of the same drawing in another place. Its second record holds the u16 number of the group, an i32 with the number of the group's first record, and two i32 with the distance from the original. In all 199 copies in the samples and in a plain drawing made for this page, the group is there, its first record has that number, and its box moved by that distance has its corner at x and y. The angle of the record of kind 2 turns the copy around that corner. Its width and height are those of the box, without the turn. It has the colours of the original, not the one in its own record.

A copy has no shapes in the file, only this reference, so it can be incomplete or empty:

- **It shows the records of the group from the first one on, up to the first record that isn't in the group.** When a part of the original is changed, the changed objects move to the end of the file. They keep their group, but the copies no longer show them, neither on the screen nor in the program's DXF. A command of the program, 実体更新, puts the group together again.
- **The number of the first record can be wrong.** After that command it was 34 in a file with 32 records, and the program still showed the copies. So look for the first record with the number of the group.
- When the original is deleted, the copies stay in the file and show nothing, without a message.

A reader that wants the picture of the program has to do the same, and should report how many copies have no original or only a part of it.

**A linked drawing** has the name of the file as its text, without `.DRA`, and the angle from the record of kind 2. The drawing is found and shown again each time. Linked drawings can hold linked drawings, down to the second level. By the manual the name has the full path if the file isn't in the same folder.

**Its scale is part of the name:** `s100,1.5,0.5` is `s100.DRA`, 1.5 times as wide and 0.5 times as high. With one number it counts for both, and without one it is 1. A circle takes the first.

**A link can be scaled once more, and the file doesn't say so.** The program has a setting that fits the scales of the two drawings: a link is then also drawn (scale of the drawing it is in) / (scale of the linked drawing) times as large, so a drawing at 1:50 becomes twice as large in one at 1:100. The setting is on at every start, so a reader should do the same, and say so.

The two sizes in the record of kind 2 are used as an offset. A point p of the linked drawing goes to

`x, y - sizes - b + p`, with p times both scales and then turned, and b turned

Here b is the place of the base point in a box with its left bottom at 0,0 and the width and height of the whole object, from the second record. It is 0,0 for the left bottom, 0,height for the left top, and half of each for the middle. The width and height already hold the scales. The sizes are neither turned nor scaled by the numbers in the name.

This was compared with the screen of MTcad 2.22 for links held at the left bottom, the left top and the middle, turned and not turned, and all of them are in the right place to within a pixel. The other six base points weren't tried, nor was a scale in the name together with a base point other than the left bottom. By the notes from the program the stored width and height count even if the linked drawing has grown since.

In links made with 2.22, the sizes are the lowest x and y of the box around the linked drawing, texts included, times the fitted scale. So the link has its base point on x, y, unless it is turned. That is also so in 13 of the 32 links in the samples. In the other 19 the sizes are those of a letter, the width of the box divided by the number of letters in the name, and its height. The maker probably meant something else there, but MTcad 2.22 uses them all the same: in its sample `ROOM3.DRA` it shows a piece of furniture sticking out through a wall, just where this sum puts it. By the notes from the program it doesn't work the sizes out again when the linked drawing changes.

If the linked drawing isn't there, the program shows a crossed box with the stored width and height, and the name of the file.

**A linked text file** has one more record of kind 3 before the name: an i32 distance between lines, a u16 number of letters in a line, and a u8 width of a tab. The number of lines is the most it will show. The name has its ending.

**A linked picture** has the name of the file with its ending as its text, x and y at the left bottom, and its size on the drawing as the width and height of the whole object. The two sizes in the record of kind 2 are 0.

### Drawings shown under this one

By the manual they are never fitted to the scale or the precision of the drawing, and copies inside them aren't shown.

### What the program's DXF leaves out

- Linked texts and pictures, hidden layers, and the names of layers
- The turn of a linked drawing. A link turned by 30 degrees comes out turned by 0.05: 30,000,000 cut down to 16 bits is 50,048. Its own screen shows the link right, and copies are exported right. If the link is held at another point than the left bottom, b is still turned by the whole angle, so the link is in the wrong place too
- Drawings shown under this one are written as if they were part of it

## Open questions and notes

- What the unit 2 would be
- A linked drawing that has another precision or unit than the one it is in
- Links held at the six base points that weren't tried, and a scale in the name with a base point other than the left bottom

## Sources

- Manual of MTcad 2.22, 1997, on DiscMaster
- Layout: checked for this page against the samples on DiscMaster and drawings made in MTcad 2.22, December 2026
