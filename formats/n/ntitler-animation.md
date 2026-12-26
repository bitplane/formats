---
id: ntitler-animation
name: "NTitler animation"
also_known_as: ["NT", "NTitler Pro"]
kinds: ["animation", "vector"]
extensions: ["nt"]
mime_types: []
platforms: ["Amiga"]
developers: ["Michiel den Outer"]
first_released: "<=1996"
date_basis: "sourced limit: dates of the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# NTitler animation

Moving titles of NTitler, an Amiga program for video makers. It turns words in outline letters in space and plays them at once, without the long wait of ray tracing. Pictures, sounds and colour effects can go with them.

## How to recognise it

The file starts with `BT90`, by TrID's list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| NTitler Pro (Amiga, closed) | the program itself; it can also save the title as an ordinary Amiga animation (ANIM5) |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nt-show.trid.xml), from 87 files
- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) at Aminet: what the program does, and the list of its files

## Samples

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro): 88 titles in the folder `Shows` of the package

## Original software

- [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) (1996) at Aminet

The package was not unpacked for this page.

## Related formats

- [IFF ANIM](../i/iff-anim.md): the animation that the program can export
- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md): outlines that a tool beside it turns into letters and logos

## Technical specification

The bytes aren't described, but the list of files shows something. The 88 titles in the package are 698 to 1,800 bytes long, and every size is 698 plus a whole number of times 58. So a title is almost certainly a list of records of 58 bytes, perhaps one for each word or event. How much of the 698 bytes is the head isn't known.

The files are far too short to hold pictures or letters. They can only name them.

## Open questions and notes

None recorded yet.

## Sources

- Date: the titles in [NTitler Pro 2.2](https://aminet.net/package/gfx/misc/ntpro) are dated May 1996
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nt-show.trid.xml)
