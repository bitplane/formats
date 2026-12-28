---
id: design-your-own-home-plan
name: "Design Your Own Home plan"
also_known_as: ["DYOH Architecture plan", "DYOH Landscape plan"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Abracadata"]
first_released: "<=1989"
date_basis: "sourced limit: the manual of January 1989 for the Apple II names the Macintosh version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# Design Your Own Home plan

House and garden plans from the Macintosh programs Design Your Own Home Architecture and Design Your Own Home Landscape, by Abracadata. A plan is a QuickDraw picture with a header in front of it, and openings, groups and plants marked by comments in the picture.

## How to recognise it

A house plan begins with `DYAH`, a garden plan with `DYLH`. These are also the names used in the picture comments.

## Versions and variants

Bytes 4 to 7 are `01 01 00 01` in 64 samples and `01 01 00 02` in 2. No difference was looked for. The programs were also sold for the Apple II, the Apple IIGS and IBM computers. Whether those files are alike was not looked at. The Windows program Design Your Own Home 3D is a different one, and its files were not looked at.

## What opens it

The original programs. No other program was tried. Without its first 512 bytes the rest is a [PICT](../p/pict.md) of version 1, so a PICT reader that takes files without a header may open it.

## Documentation

- The picture itself is documented in Apple's Inside Macintosh, as PICT version 1. Nothing was found about the header and the comments
- [Manual of Design Your Own Home Interiors](https://archive.org/details/Design_Your_Own_Home_Interiors-Manual) for the Apple II (1989): the program, not the file

## Samples

- 72 house plans and 24 garden plans on [Eagles Nest Mac Collection, disc 2](https://discmaster.textfiles.com/browse/21171/), in `CAD & Drafting/DYOH`, `DYOHLibrary` and `DYOH L&I`

## Original software

- In the same folders on that disc
- [Design Your Own Home Suite](https://archive.org/details/design-your-own-home-suite) (2001) for later Macintosh systems, at the Internet Archive. It was not opened for this page

## Related formats

- [PICT](../p/pict.md): what the plan is made of

## Technical specification

This was worked out from 46 house plans and 20 garden plans. In all 66 the picture can be read code by code up to its end, which is also the end of the file. The programs were not run or taken apart.

Numbers are big-endian. The first 512 bytes are the header:

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 letters | `DYAH` or `DYLH` |
| 202 in `DYAH`, 214 in `DYLH` | 80-bit float | scale, feet to an inch on paper: 8, 10, 16 or 32 |
| 212 in `DYAH`, 224 in `DYLH` | 2 80-bit floats | the same as feet to a point (1/72 inch), across and down |

The rest of the header has settings of the program, and in some files a piece of the last text, left over.

The picture starts at 512. Coordinates in it are in points. Multiply by the second scale to get feet. In two plans, with the scales 8 and 10, the overall width written in the drawing agrees with it to about one part in a hundred.

The frame of the picture in garden plans is not usable. All four numbers were wrong in the six looked at.

### Comments

Each is a long comment (code A1) of kind 100. Its data begins with the four letters and a u16:

| Number | Meaning |
|---|---|
| 0x14, 0x15 | start and end of a group |
| 0x17, 0x18 | start and end of an opening in a wall, such as a window: a thick white line over the wall, then thin black lines |
| 0x0A, 0x1A | start and end of a text. The first has 121 bytes and more, with its box, its settings, and the text again |
| 0x1D, 0x1E, 0x1F, 0 | in house plans, not worked out. 0x1F repeats the scale |
| 0x20, 0x21, 0x23, 0x24 | in garden plans, each with a u16. 0x20 is probably the kind of plant, 1000 and up |

Starts and ends match in all files. Walls are thick lines without a comment of their own. Doors and furniture are lines, arcs and ovals in groups, and nothing says what they are.

## Open questions and notes

- The other fields of the header.
- The numbers for plants. The program may have a list of plants with these numbers.
- TrID, a weak source, knows another drawing of Abracadata with the ending `.aig`. It begins with `Abracadata  drawing` and the bytes `1A 1A` in 2 files. Which program made it is not known

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
- [Manual of Design Your Own Home Interiors](https://archive.org/details/Design_Your_Own_Home_Interiors-Manual)
- [Design Your Own Home Suite](https://archive.org/details/design-your-own-home-suite)
