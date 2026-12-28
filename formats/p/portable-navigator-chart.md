---
id: portable-navigator-chart
name: "Portable Navigator chart (CHT, 000 to 009)"
also_known_as: ["PN chart", "CHT", "00N"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["cht", "000", "001", "002", "003", "004", "005", "006", "007", "008", "009"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Effective Solutions (Data Products)"]
first_released: "<=1996"
date_basis: "sourced limit: [Portable Navigator](http://web.archive.org/web/19961103195958/http://www.effective-solutions.co.uk:80/pnav.html), November 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader"]
---

# Portable Navigator chart (CHT, 000 to 009)

Sea charts of Portable Navigator, a program that shows a boat's position and logs surveys. The user draws the charts by tracing a paper chart, or turns coastline data into one. A chart is made of lines, not of dots.

## How to recognise it

There is no known signature. A chart has a main file `.cht`. Further layers of the same chart have the endings `.000` to `.009`.

Other programs use `.cht` too, among them [Navigator and VRTool vector chart](../n/navigator-vector-chart.md).

## Versions and variants

- Older versions hold up to 5400 points in a chart; the later ones hold 10800.
- From version III all layers fit in one `.cht` file. The single layer files stay for older charts.
- The way the points are stored has stayed the same since the version for DOS.

## What opens it

| Program | What it does |
|---|---|
| Portable Navigator (Effective Solutions) | makes, shows and prints the charts; every version reads the charts of the older ones |
| Pos2cht (Effective Solutions, free) | makes a chart from coastline data |

## Documentation

- [Portable Navigator 3.07, user's guide](https://archive.org/details/manualzilla-id-5902607), January 2007: the files and layers of a chart
- [The history of Portable Navigator](http://web.archive.org/web/20211202191835/https://www.effective-solutions.co.uk/The%20History%20of%20Portable%20Navigator.pdf) (PDF), 2011, by its author: how the points are stored
- [Portable Navigator, 1996](http://web.archive.org/web/19961103195958/http://www.effective-solutions.co.uk:80/pnav.html): the version for DOS and its limits
- [Free worldwide coastline charts, 1998](http://web.archive.org/web/19981206153948/http://www.effective-solutions.co.uk:80/getcoast.html): how to turn coastline data into a chart

## Samples

None was found. The demos may hold charts; this was not checked.

## Original software

The maker's old pages offer these downloads:

- [Portable Navigator 7.32 for DOS, demo](http://web.archive.org/web/19961103200038/http://www.effective-solutions.co.uk:80/pndemo.exe), 1996
- [Portable Navigator 3.05 for Windows, demo](http://web.archive.org/web/20021204185032/http://www.effective-solutions.co.uk:80/PN305%20Demo.exe), saved in 2002
- [Portable Navigator 3.07 for Windows, demo](http://web.archive.org/web/20071029085541/http://www.effective-solutions.co.uk/PN307%20Demo.exe), saved in 2007
- Pos2cht, on [the page about coastline charts](http://web.archive.org/web/19981206153948/http://www.effective-solutions.co.uk:80/getcoast.html), 1998

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Two numbers make a point: latitude and longitude in degrees, each a packed floating point number of 48 bits. This is the author's description. It adds:

- The type of line is given by adding a fixed amount to the numbers.
- The pair -1, -1 lifts the pen, so a new line starts after it.
- The data is stored in blocks. The size of a block isn't given.

## Open questions and notes

- The programs were written in Turbo Pascal and Delphi, whose 48-bit number type "Real" would fit. The author doesn't name the type.
- The amounts for the types of line are not known.

## Sources

- [Portable Navigator 3.07, user's guide](https://archive.org/details/manualzilla-id-5902607)
- [The history of Portable Navigator](http://web.archive.org/web/20211202191835/https://www.effective-solutions.co.uk/The%20History%20of%20Portable%20Navigator.pdf)
- [Portable Navigator, 1996](http://web.archive.org/web/19961103195958/http://www.effective-solutions.co.uk:80/pnav.html)
- [Free worldwide coastline charts, 1998](http://web.archive.org/web/19981206153948/http://www.effective-solutions.co.uk:80/getcoast.html)
