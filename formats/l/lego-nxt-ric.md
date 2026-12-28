---
id: lego-nxt-ric
name: "RIC (LEGO Mindstorms NXT)"
also_known_as: ["NXT icon", "NXT picture"]
kinds: ["raster", "icon or cursor"]
extensions: ["ric"]
mime_types: []
platforms: ["LEGO Mindstorms NXT"]
developers: ["LEGO"]
first_released: "<=2007"
date_basis: "sourced limit: John Hansen's post about RICScript; 2007-02-24"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# RIC (LEGO Mindstorms NXT)

Pictures for the small screen of the NXT brick of LEGO Mindstorms. A file is a little drawing program: it brings its own bitmaps and says where to copy them, and it can draw lines, boxes and dots. A robot's program can hand over numbers, so that one file gives many pictures.

## How to recognise it

Nothing in the sources describes a mark at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BricxCC (Windows, open source) | John Hansen's programming tool for the NXT; edits the files, and turns them into the text language RICScript and back |
| nxtRICedit, by Andreas Dreier | editor |
| [RICcreator](http://riccreator.sourceforge.net/) (open source) | shows and edits all 11 commands |

## Documentation

- [NXT & RIC](https://news.lugnet.com/robotics/nxt/?n=776) (2007): how numbers from outside get into a file
- [RICScript](https://news.lugnet.com/robotics/?n=26889) (2007), with a sample
- [Thread at Mindboards](https://mindboards.org/viewtopic.php?p=1808) (2010): fonts made as RIC files, and the bits of a value
- [RICcreator](http://riccreator.sourceforge.net/)

## Samples

- `letters.ric`, among the [NXC sample programs](http://bricxcc.sourceforge.net/nbc/); not opened for this page

## Original software

- [BricxCC](http://bricxcc.sourceforge.net/)
- [RICcreator](http://riccreator.sourceforge.net/)
- [LEGO Mindstorms NXT Software 2.1](https://archive.org/details/lego-mindstorms-nxt-software-v2.1-and-user-guide) for Windows and macOS, LEGO's own program for the NXT, with the user guide. Whether it holds RIC files was not checked

## Related formats

- [RGF (LEGO Mindstorms EV3)](../r/rgf-lego-mindstorms-ev3.md): pictures for the next brick, the EV3

## Technical specification

From the three posts. No full description was found. The commands have these names in RICScript:

| Command | What it does |
|---|---|
| `desc` | options, width and height |
| `sprite` | defines a bitmap and gives it a number |
| `varmap` | defines a table that turns one number into another |
| `copybits` | copies a part of a sprite to the screen |
| `line`, `rect`, `pixel` | draw a line, a box or a dot |

RICcreator counts 11 commands. Circle, ellipse and polygon are among the others.

**Numbers from outside.** Each value has 16 bits. If one of the top 4 bits is set, the value isn't a number to use. It then says where to find it:

| Bits | Meaning |
|---|---|
| F000 | not 0: take the number from outside |
| 0F00 | which `varmap` to send it through |
| 00FF | which of the numbers from outside to take |

The brick's first software looks only at the last 4 bits of the third part, so it can reach 16 numbers. John Hansen calls this a mistake in the software.

With his improved software for the brick, a `desc` with the options 8001 (hexadecimal) makes a font: sprite 1 holds the letters, and the width and height in `desc` are those of one letter.

## Open questions and notes

None recorded yet.

## Sources

- [NXT & RIC](https://news.lugnet.com/robotics/nxt/?n=776)
- [RICScript](https://news.lugnet.com/robotics/?n=26889)
- [Thread at Mindboards](https://mindboards.org/viewtopic.php?p=1808)
- [RICcreator](http://riccreator.sourceforge.net/)
