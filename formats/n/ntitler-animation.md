---
id: ntitler-animation
name: "NTitler animation"
also_known_as: ["NT", "NTitler Pro", "NTitler show", "BluffTitler (Amiga)"]
kinds: ["animation", "vector"]
extensions: ["nt"]
mime_types: []
platforms: ["Amiga"]
developers: ["Michiel den Outer"]
first_released: "<=1995"
date_basis: "sourced limit: the history of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# NTitler animation

Moving titles of NTitler, an Amiga program for video makers. It turns words in outline letters in space and plays them at once, without the long wait of ray tracing. Pictures, sounds and colour effects can go with them. The program calls such a title a show.

## How to recognise it

The file starts with `BT90` (`42 54 39 30`). TrID's list says so, and all 88 shows in the package do.

## Versions and variants

| Program | Date | What changed for the show |
|---|---|---|
| BluffTitler 1.0 | September 1994 | first release, under another name |
| BluffTitler 1.1 | January 1995 | the text can change from key to key, and all settings are saved in the `.NT` file |
| NTitler 1.0 | August 1995 | the new name; pictures for the background and for the front and sides of the letters |
| NTitler 1.1 | November 1995 | wireframe, reverse, colour cycling |
| NTitler Pro 2.0 | June 1996 | sounds, five fonts, export as ANIM5 |
| NTitler Pro 2.1 | August 1996 | letters and logos from DXF files |
| NTitler Pro 2.2 | October 1996 | titles in high resolution with overscan have 736 x 566 pixels; colour cycling also in the ANIM5 file |

This is from the history in the guide. Whether the file itself changed with a version isn't told.

## What opens it

| Program | What it does |
|---|---|
| NTitler Pro (Amiga, closed) | the program itself; it can also save the title as an ordinary Amiga animation (ANIM5). The unregistered program plays shows too, also from the command line |

## Documentation

No description of the bytes was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nt-show.trid.xml), from 87 files
- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) at Aminet: the guide `NT.English` in the package explains every setting and has the history of the program

## Samples

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro): 88 shows of 698 to 1,800 bytes in the folder `Shows` of the package, such as `Demo/Explosions.NT`, `HomeVideo/Birthday.NT` and `Jokes/Baboon.NT`. The pictures, fonts and sounds they need are there too, in `Backdrops`, `Fonts` and `Samples`

## Original software

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) (1996) at Aminet

## Related formats

- [IFF ANIM](../i/iff-anim.md): the animation that the program can export
- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md): outlines that a tool beside it turns into letters and logos
- [NTitler font](ntitler-nfont.md): the letters

## Technical specification

The order of the bytes isn't described. The guide tells what a show holds:

- the names of the files for the font, the background and the sounds, and not these files themselves. A background must be an IFF picture with exactly the size of the screen
- up to 100 keys, the points in time between which the program moves the text
- up to 8 sounds, which are IFF 8SVX files
- three colours: for the text and for the top and the bottom of the background
- the measures of the letters: width, height, depth, slant and the space between letters and lines
- the switches for the screen and the effects, such as interlace, overscan, genlock, fading, explosion, implosion, wireframe, loop and colour cycling

A key holds the text, the number of a sound, the place and the direction of the eye and the place and the direction of the text. In the text, `@` begins a new line. A show may last 8 minutes at most, with 50 pictures in a second on a PAL machine and 60 on an NTSC machine.

The sizes of the 88 shows fit this: each is 698 bytes plus a whole number of times 58, so a key probably takes 58 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: the history in the guide of [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) names the `.NT` file for the version of January 1995. The shows in the package are dated May 1996
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nt-show.trid.xml)
