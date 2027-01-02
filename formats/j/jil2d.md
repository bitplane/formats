---
id: jil2d
name: "JIL2D drawing"
also_known_as: ["JIL drawing", "JIL figure", "JIL figure library"]
kinds: ["vector"]
extensions: ["dwg", "fig", "fnt", "lib"]
mime_types: []
platforms: ["Atari ST"]
developers: ["JIL Corporation"]
first_released: "<=1988"
date_basis: "sourced limit: the shareware edition 1b is dated 2 February 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# JIL2D drawing

The drawings of JIL2D, a 2D CAD program for the Atari ST that is driven by typed commands. A drawing, a figure and a font have one layout, and a library has a list of figures.

## How to recognise it

| Offset | Bytes | Contents |
|---|---|---|
| 0 | 2 | `014D` in a drawing, a figure or a font, `006F` in a library |
| 2 | 2 | version, `000F` in what 1b saves and `0001` in the files that came with it, in all libraries and in figures that a library can take in |
| 4 | 2 | how many lines there are, or how many figures in a library |

The first line comes right after that, and the first digit of its third word is never 0. An AutoCAD drawing also ends in `.dwg`, and starts with `AC`.

## Versions and variants

Version `0001` has the same layout as `000F`. 1b opens both as a drawing, but only takes a figure into its library from a file with `0001`. It saves drawings with `000F`.

## What opens it

| Program | What it does |
|---|---|
| JIL2D shareware 1b (closed) | the original program. It opens files made from this description, and saves the same lines again. It saves up to 400 lines |
| JILCOMP (closed) | the commercial edition, which could also export DXF, IGES, GEM and plots. Not found |
| [oldcad](https://github.com/bitplane/oldcad) | reads all four kinds, and writes drawings |

## Documentation

None for the layout. The program's own help names the commands that read and write these files.

## Samples

None found yet, apart from the two drawings that come with the program.

## Original software

- [JIL2D 1b](https://discmaster.textfiles.com/browse/10761), in `serie_v/v_303/v_303.zip` on the CD Atari Forever 2, DiscMaster

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): JILCOMP could export it

## Technical specification

From about 230 files that were drawn in 1b with known numbers, and from files made to try things out and opened in it. Pictures made from this agree with its screen to the pixel.

All numbers have the high byte first. A word has 16 bits, and a real number is an IEEE double. The program works with about 7 figures, so most of them are rounded to that. Y goes up. The unit is an inch unless the user says something else, and the file doesn't say.

A drawing has these after its first six bytes:

1. the lines
2. a word with the number of copies of figures, and the copies, with the newest first
3. a word with the number of text buffers, and the buffers

### Lines

| Bytes | Contents |
|---|---|
| 2 | number of points |
| 2 | layer, 0 to 31999 for the user. 32001 has dimensions, 32002 texts and 32003 hatching |
| 2 | look |
| 18 each | the points: x, y and a word with flags |

| Bits of the look | Contents |
|---|---|
| 13 to 15 | line style |
| 12 | chosen |
| 11 | construction line |
| 9 | it's a text |
| 8 | it's a dimension |

| Style | On the screen |
|---|---|
| 1, 7 | thin |
| 2 | dashes of 12 dots and gaps of 4 |
| 3, 5 | thick |
| 4 | dashes of 2 dots and gaps of 6 |
| 6 | 8 dots, a gap of 3, 2 dots, a gap of 3 |

| Flag of a point | Contents |
|---|---|
| `0008` | a straight line comes here from the point before. On the first point it comes from the last one, and closes the line |
| `0002` | the start or the end of an arc |
| `0001` | the middle of an arc, from the point before this to the one after it |
| `0010` | on a middle, the arc goes clockwise |

Without `0008` there is a gap. A circle has five points: the middle with no flags, a point on it, the middle with `001B`, the same point, and the middle again. An arc whose middle is the first point doesn't show, and neither does a line with one point. A hatching is a line with a gap after every second point.

### Texts

A text has one point. The text itself follows the look, and ends with a zero. Then come 118 bytes:

| Offset | Bytes | Contents |
|---|---|---|
| 0 | 16 | where the place is in the box of the text, -1 to 1 across and up. -1 and -1 is the bottom left corner |
| 16 | 32 | whatever was in memory |
| 48 | 8 | angle in radians |
| 56 | 8 | height of a capital, in inches on paper |
| 64 | 2 | whatever was in memory |
| 66 | 32 | left, bottom, right and top of the text in the drawing. The program works them out again |
| 98 | 2 | whatever was in memory |
| 100 | 18 | the place: x, y and 0 |

Each letter has a square as wide as the text is high. Byte 10 starts another row, 1.5 heights further down. The box goes around all the squares.

Some bytes are signs: 1 is °, 15 is Ø and 20 is ±. From 128 on a byte shows the letter with the number 256 less that, so it isn't the Atari's own. There are no letters for `& * @ \ ^ _` and for 96 and 123 to 126. An `@` in a text makes 1b draw without end.

### Dimensions

The look is followed by the way to write the number, which ends with a zero, then a word with the kind, and the points.

| Kind | Measures | Points |
|---|---|---|
| 0 | the way from the first to the second | first, second, a place on the line |
| 1 | the same, level | first, second, a place on the line |
| 2 | the same, upright | first, second, a place on the line |
| 3, 4 | a radius, with the arrow from outside or from the middle | middle, a point on the circle, the bend in the line to the number |
| 5, 6 | a diameter, with the arrow from outside or right across | middle, a point on the circle, the bend in the line to the number |
| 7 | an angle up to 180 degrees | a point on one side, the corner, a point on the other, the middle of the number |

The program's own menus give the point on the circle first and the middle second in kinds 3 to 6, and then draw the arrow in an odd place.

In the way to write it, `#.##` is the number with as many decimals as there are `#` after the point. What is before and after that stays. There's no 0 before the point of a number below 1. A name between colons is another way:

| Name | Shows |
|---|---|
| `#:frac:` | whole and a fraction, up to 32nds: `6 17/32` |
| `#:ft-in:` | `2 FT - 6 3/32 IN` |
| `#:'":` | `2' 6 3/32"` |
| `#:in2mm:` | inches as millimetres: `101.60mm` |
| `#:mm2in:` | millimetres as inches: `.157in` |
| `#:in2dual:`, `#:mm2dual:` | both, in two rows |
| `#:dimval*25.4:` | any sum, with two decimals |

A fraction that rounds to 32/32 is left out, so 5.99 shows as 5.

Sizes are in inches on paper. Letters are 3/16 high and level, and arrows are 0.2 long. The line from a point starts 0.05 from it and goes on for 0.1 after the dimension line. If the text with 3.5 heights doesn't fit, or 4.5 heights for an upright one, the arrows point in from outside with lines of 0.3, and the text goes after the first.

### Copies of figures

| Bytes | Contents |
|---|---|
| up to a zero | name of the figure |
| 16 | x and y |
| 8 | angle in radians |
| 8 | size |
| 2 | `1003`, or `0003` if it isn't chosen |

The figure itself isn't in the drawing. The program looks in the library that it has loaded, which is `STANDARD.LIB` at first.

### Text buffers

These are the program's variables. Each has a name, its contents and a command, and all three end with a zero. The command is what the program does when the contents change.

`DWGSCALE` is how long something is on paper compared with the drawing, so 0.02 is 1:50. The sizes of texts and dimensions are divided by it. `UNITS` is `in` or `mm`.

The usual way to save asks for `DWGSCALE` and only writes the number of buffers, 1, without the buffer. So nearly all drawings have a 1 at the end, and the scale is lost. After the command `save-textbuf DWGSCALE`, `.write-binary all NAME.DWG TEXTBUFS` writes the contents too.

When it opens a file, the program sets the contents, does the command that the buffer had before, and only then takes the new command. Its own command for `DWGSCALE` only shows the scale. To have the scale used, a file needs the buffer twice: with the contents 1 and the command `.draw-scale $DWGSCALE`, and then with the real scale.

### Libraries and fonts

A library has the name of each figure, which ends with a zero, then a word with the number of its lines, and the lines. A font is a figure with each letter at the x of its number, so `A` is from 65 to 66.

### Limits

- Opening a line takes much longer with more points: 8 seconds for 1000 and 27 for 2000. It doesn't seem to end with 4000
- 1b opened a drawing with 5000 lines

## Open questions and notes

- The names of layers aren't in the file, and what is on a hidden layer isn't saved
- What styles 3 and 5 look like on a plot, as the shareware can't make any

## Sources

- [JIL2D 1b](https://discmaster.textfiles.com/browse/10761), its help and what it saves
