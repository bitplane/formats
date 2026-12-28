---
id: gfa-draft
name: "GFA Draft"
also_known_as: ["GFA-DRAFT plus"]
kinds: ["vector"]
extensions: ["000", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["GFA"]
first_released: "<=1987"
date_basis: "sourced limit: the edition by MichTron"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# GFA Draft

The drawing files of GFA Draft plus, a 2D CAD program for the Atari ST. The manual says how they are stored.

## How to recognise it

There is no signature. The length is a multiple of 6 and at most 64 KB. The extension is a number: `.000` or `.001` for the first level of a drawing, `.002` for the next, and so on. A text file with the same name and the extension `.INF` holds the settings.

## Versions and variants

The manual covers version 3.13. It says that later versions will only add to the format.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| GFA Draft plus (closed) | the original program. Two programs that came with it, `DXFDRAFT.PRG` and `DRAFTDXF.PRG`, convert from and to DXF ([manual](https://archive.org/details/gfa-draft-plus-manual-3.13-1990), appendix J) |

## Documentation

- [GFA Draft plus manual 3.13](https://archive.org/details/gfa-draft-plus-manual-3.13-1990) (1990), archive.org. Appendix D has the layout of the drawings and of `.INF` files

## Samples

None found yet.

## Original software

- [GFA Draft 3.13](https://archive.org/details/gfa-draft-v3.13), archive.org
- [GFA Draft, MichTron](https://archive.org/details/microdeal-price-list) (1987), the edition for the United States: images of the program and data disks, archive.org

Neither was opened for this page.

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): the way in and out

## Technical specification

From the [manual](https://archive.org/details/gfa-draft-plus-manual-3.13-1990). A drawing is a list of records of three 16-bit whole numbers: a mark, x and y.

For the start and the end of a symbol the mark is 4 and 0, and the other two numbers hold its name. Otherwise bit 0 tells which of these it is:

| Bits | A letter (bit 0 is 0) |
|---|---|
| 1 to 8 | the character |
| 9 | 1 for the second character set |
| 10, 11 | turned by 0, 90, 180 or 270 degrees |
| 12 | mirrored |
| 13 to 15 | size |

| Bits | A point of a line (bit 0 is 1) |
|---|---|
| 1 | 0 for the start, 1 for the end |
| 2, 3 | solid, short dashes, long dashes, or dashes and dots |
| 4 to 7 | width, in steps of 0.30 mm |
| 8 to 11 | not used |
| 12 to 15 | special kinds of line |

That is all a drawing can hold. Circles are saved as straight lines, 36 of them at first, and text as single letters. The other limits:

- 10 levels, each in a file of its own
- One colour for each level, which is not in the drawing
- 64 KB for each file, so about 10,900 records

## Open questions and notes

- The order of the bytes and the unit of x and y are not given. The Atari puts the high byte first
- When a DXF file has several colours on one layer, they are lost, by the manual

## Sources

- [GFA Draft plus manual 3.13](https://archive.org/details/gfa-draft-plus-manual-3.13-1990)
- Date, as a limit: [GFA Draft, MichTron](https://archive.org/details/microdeal-price-list), dated 1987
- The example of an `.INF` file in the manual is dated 19 September 1988
