---
id: mitsubishi-s340-10-printer-raster
name: "Mitsubishi S340-10 printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Mitsubishi"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# Mitsubishi S340-10 printer raster

Pictures on their way to a Mitsubishi S340-10, a colour printer that works with heat and dye. The file is the list of commands that the printer gets.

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

The largest A4 picture is 1184×1452 pixels.

## Open questions and notes

- writer source (netpbm ppmtomitsu.c) shows the layout

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: `mitsu.h`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/mitsu.h)
- [Manual of `ppmtomitsu`](https://netpbm.sourceforge.net/doc/ppmtomitsu.html)
