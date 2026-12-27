---
id: mitsubishi-s340-10-printer-raster
name: "Mitsubishi S340-10 printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Mitsubishi"]
first_released: "<=1989"
date_basis: "sourced limit: the printer was on sale in 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# Mitsubishi S340-10 printer raster

Pictures on their way to a Mitsubishi S340-10, a colour printer that works with heat and dye. It was on sale in 1989 for 13,995 dollars, and printed a page with 150 dots per inch in less than two minutes. The file is the list of commands that the printer gets.

## How to recognise it

Files written by Netpbm begin with `11 1B 5A`: "on line", then "clear the memory". No extension is known.

## Versions and variants

None recorded yet.

## What opens it

No program was found that turns such a file back into a picture.

| Program | What it does |
|---|---|
| [Netpbm `ppmtomitsu`](https://netpbm.sourceforge.net/doc/ppmtomitsu.html) | writes only |

## Documentation

No manual from Mitsubishi was found. Netpbm's source shows all the commands it uses.

- [Netpbm: `mitsu.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/mitsu.h), the list of commands
- [Manual of `ppmtomitsu`](https://netpbm.sourceforge.net/doc/ppmtomitsu.html)
- [Netpbm: `ppmtomitsu.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/ppm/ppmtomitsu.c): which commands are sent in which order, in an unofficial mirror of Netpbm

## Samples

None recorded yet.

## Original software

- [Netpbm](https://netpbm.sourceforge.net/): `ppmtomitsu` writes these files

## Related formats

None recorded yet.

## Technical specification

From Netpbm's source. Most commands are the byte `1B` (escape) and one or two characters:

| Command | Meaning |
|---|---|
| `ESC # P` | paper size: A4, A or longer sheets |
| `ESC & A` | order of the data: by colour, by row, or with a colour table |
| `ESC & I` | colours: red-green-blue or yellow-magenta-cyan |
| `ESC & H`, `ESC & V` | width and height, two bytes each, high byte first |
| `ESC # L` | 6 or 8 bits per colour |
| `ESC C` | which colour comes next |
| `ESC O` | the pixels begin |
| `0C` | print |

More commands that `mitsu.h` names: `ESC & P` and `ESC & Q` (make the picture 1 to 3 times larger across and down; a byte 1 follows the number), `ESC & W` (reverse the colours), `ESC # C` (number of copies), `ESC & S` and `ESC & T` (shift in inches), `ESC & C` (put in the centre), `ESC & J` and `ESC & K` (shift in pixels, two bytes), `ESC # E` (sharpness), `ESC # R` (turn the picture), and the byte `13` for "off line".

Netpbm sends the pixels in one of three ways. `ESC & A` says which, with a digit as text:

| `ESC & A` | When | Data |
|---|---|---|
| `3` | up to 255 colours | `ESC & L`, then for each colour `$`, its number, red, green and blue; `04` ends the table. After `ESC O` comes one byte for each pixel |
| `0` | more colours | the whole picture three times: `ESC C 1`, `ESC O` and all red values, then the same with `2` for green and `3` for blue |
| `1` | option `-tiny`, which needs little memory | one `ESC O`; then for each row all red, all green and all blue values |

There is no packing: a value is one byte, from 0 to 255. Rows go from top to bottom. Netpbm always chooses red-green-blue.

The largest A4 picture is 1184×1452 pixels.

## Open questions and notes

- writer source (netpbm ppmtomitsu.c) shows the layout

## Sources

- Date and the facts about the printer: [MacWorld, November 1989](https://archive.org/details/MacWorld_8911_November_1989)
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: `mitsu.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/mitsu.h)
- [Manual of `ppmtomitsu`](https://netpbm.sourceforge.net/doc/ppmtomitsu.html)
- [Netpbm: `ppmtomitsu.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/ppm/ppmtomitsu.c)
