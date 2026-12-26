---
id: supercad-drawing
name: "SuperCAD drawing"
also_known_as: ["SuperCAD Zeichnung", "SuperCAD Bildebene", "SuperCAD Symboldatei"]
kinds: ["vector"]
extensions: ["zng", "bid", "smd"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer", "versions"]
---

# SuperCAD drawing

Flat drawings from SuperCAD, a small drawing program for the Atari ST with German menus. It has six layers and libraries of symbols. The program calls itself "Public-Domain SUPERCAD". Other programs called SuperCAD have nothing to do with it.

There are three kinds of files, made of the same records:

| Ending | German name | What it is |
|---|---|---|
| `.zng` | Zeichnung | a whole drawing, with its layers and at most one symbol file |
| `.bid` | Bildebene | one layer |
| `.smd` | Symboldatei | a library of symbols |

## How to recognise it

There is no signature. In all three the u32 at the start, high byte first, is half the size of the file. Then:

- `.zng`: the u32 at 4 is 0 or 1, and the parts found by the header fill the file from byte 80 to the end
- `.bid`: the u16 at 28 is 3, and 36 to 39 are 0
- `.smd`: the bytes 4 to 11 and 16 to 39 are 0

`.smd` is used for many other things.

## Versions and variants

The copy that was looked at has files of 20 May 1989. Its info box offers a printer driver "from about October 1987", so the program is probably from 1987.

## What opens it

| Program | What it does |
|---|---|
| SuperCAD (Atari ST, closed) | the original program |

No open reader was found.

## Documentation

None found. The info box offers a manual of about 15 pages for a small sum.

## Samples

A drawing, a layer and two libraries come with the program.

## Original software

- SuperCAD on [DiscMaster](https://discmaster.textfiles.com/browse/10761), as `serie_p/p_2015/p_2015.zip` on Atari Forever 2

## Related formats

None recorded yet.

## Technical specification

The layout was worked out from 23 files with known contents. A second reader, written from this description, takes all of them and the four of the maker to the last byte, and its pictures of nine drawings lie on the program's screen.

Everything is i16 or u32, high byte first. **Lengths and places in the file count words of 2 bytes.**

One unit is 1/320 inch on the paper, 0.0794 mm. x goes right and y down, from the upper left corner of the sheet. Angles are in tenths of a degree, anticlockwise from the right. The size of the sheet, the scale and the unit of the user aren't in the file.

### Drawing

| Offset | Size | Meaning |
|---|---|---|
| 0 | u32 | length of the file |
| 4 | u32 | number of symbol files inside |
| 8 | 6 × u32 | where layers 1 to 6 begin, 0 for one that isn't there |
| 32 | 3 × u32 | where symbol files 1 to 3 begin, or 0 |
| 44 | 6 × u32 | lengths of the layers |
| 68 | 3 × u32 | lengths of the symbol files |

The parts follow from byte 80 without gaps, but in no fixed order. In some drawings the symbols stand between two layers, so go by the header. Each part is a `.bid` or `.smd` as below. The length at its own start is often 0 there, and then the one in the header counts.

The program doesn't save a drawing while more than one symbol file is loaded, so more than one inside was never seen. Which layers are hidden isn't stored.

### Layer

| Offset | Size | Meaning |
|---|---|---|
| 0 | u32 | its length, or 0 inside a drawing |
| 4 | 3 × 8 bytes | names of symbol files 1 to 3 without ending, filled with zeros |
| 28 | i16 | 3 |
| 30 | 3 × i16 | how many symbols from each of them are placed here |
| 36 | 4 bytes | 0 |
| 40 | | records, to the end |

A layer that is saved by itself has only the names of its symbol files. Without those files the symbols can't be drawn, so warn.

### Records

The first word is the kind, and it is repeated as the last word. The order is the order of drawing. **A filled shape hides what is below it.**

| Kind | Object | Words between |
|---|---|---|
| 1 | line | x1, y1, x2, y2, begin, end, type, width |
| 2 | rectangle | x1, y1, x2, y2, type, width |
| 3 | circle or arc | x, y, radius, start angle, end angle, begin, end, type, width |
| 4 | upright ellipse, whole or part | x, y, two radii, start angle, end angle, begin, end, type, width |
| 5 | fill from a point | x, y, pattern |
| 6 | text | below |
| 7 | filled rectangle | x1, y1, x2, y2, pattern |
| 8 | filled circle or slice | x, y, radius, start angle, end angle, pattern |
| 9 | filled ellipse or slice | x, y, two radii, start angle, end angle, pattern |
| 10 | placed symbol | below |

Arcs go anticlockwise from the start angle to the end angle. A whole circle goes from 0 to 3600.

| Value | Meaning |
|---|---|
| type | 1 solid, 2 long dashes, 3 dots, 4 dash and dot, 5 short dashes, 6 dash and two dots. Wide lines are drawn solid whatever it says |
| width | 1, 3, 5 or 7 dots on the screen. The program calls them 0.1, 0.3, 0.5 and 0.7 mm |
| begin, end | 0 plain, 1 arrow, 2 round |
| pattern | 0 white, 1 to 7 greys, 8 black, 9 to 23 pictures such as bricks, 24 to 35 hatchings. They look like the Atari's own patterns: 1 to 24 of its dots, and then 1 to 11 of its hatchings (a guess, by eye) |

**The fill from a point** has no outline in the file. The program works it out each time it draws: it spreads from the point to what was drawn before it. If it finds a way out, it goes on to the next closed outline or the edge of the sheet. So a reader has to draw all earlier records first.

It goes by the dots on the screen **at the present zoom**, so one file has several right pictures. After opening, the program shows the normal view, with 4 units to a dot.

- A dashed or dotted outline doesn't hold the fill, whatever its type. This was seen with types 2 to 6 in the normal view and with 2 to 4 zoomed in once. With type 5 the program hung there, so 5 and 6 aren't known
- A gap holds if no dot in it stays empty. In one drawing with gaps of 1, 2, 3, 4, 6 and 8 units, only 8 leaked in the normal view, 4 and more with 2 units to a dot, and 2 and more with 1 unit to a dot
- All 18 of these cases come out right if positions are rounded down to dots, and not if they are rounded to the nearest dot or up. As it's only one drawing, this is still a guess. By this rule a gap of 5 to 7 units holds or leaks in the normal view, depending on where it is

**Text:** n, x and y of the lower left corner, style, height, turn, then n bytes of text that end in a zero, then n again. n is always even. The style adds up 1 bold, 2 light, 4 slanted, 8 underlined, 16 outlined and 32 shadow. The height is in points of the Atari's font: 5, 9, 10, 16, 18 or 22, which the program calls 1.5, 3, 4, 5, 6 and 9 mm. The turn is 0, 900, 1800 or 2700.

**Placed symbol:** number of the symbol file (1 to 3), number of the symbol in it, x and y of its middle, its width and height after turning, turn (in steps of 900), mirror (1 upside down, 2 left to right), and scale in tenths. To draw it, mirror first, then turn, then scale, then move. Texts in it keep their size and are never mirrored. It is a link: when a symbol is deleted from its library, all copies vanish from the screen. Their records stay in the layer and are still counted at its start, so expect numbers of symbols that don't exist, and draw nothing there.

### Symbol file

| Offset | Size | Meaning |
|---|---|---|
| 0 | u32 | its length, or 0 inside a drawing |
| 12 | i16 | number of symbols |
| 14 | i16 | the highest number of a symbol |
| 40 | | the symbols |

Each symbol, in words:

| Word | Meaning |
|---|---|
| 0 | its number. There can be gaps |
| 1 | the page of the library that it is on |
| 2 | its length |
| 3 to 6 | its cell on that page, in dots: left, top, right, bottom |
| 7, 8 | width and height of the cell |
| 9, 10 | the middle of the symbol in its cell |
| 11 | always 10 |
| 12 to 19 | name, 16 bytes ending in a zero. After the zero there can be the end of an older name, so don't copy it |
| 20 on | records as in a layer, measured from the middle |
| last | its length again |

## Open questions and notes

- Whether dashed lines of types 5 and 6 hold a fill at a closer zoom
- The word that is always 3 in a layer, and the one that is always 10 in a symbol
- Exact dots of the patterns, dashes, arrows and letters

## Sources

- <https://discmaster.textfiles.com/browse/10761>
- Experiments with the program
