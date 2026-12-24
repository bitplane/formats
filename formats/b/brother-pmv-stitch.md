---
id: brother-pmv-stitch
name: "Brother PMV decorative stitch"
also_known_as: ["PMV", "My Custom Stitch"]
kinds: ["vector"]
extensions: ["pmv"]
mime_types: []
platforms: []
developers: ["Brother"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Brother PMV decorative stitch

A decorative stitch for a Brother sewing machine, such as a row of leaves or a scallop. It isn't embroidery: the needle swings from side to side under the foot while the machine feeds the cloth forward and back, and the pattern repeats along the seam.

## How to recognise it

The file starts with `#PMV0001`. A copyright line for Brother follows, even in patterns that Brother didn't make.

## Versions and variants

Only `0001` is known. A [request to pystitch](https://github.com/inkstitch/pystitch/issues/61) names `.pmx` and `.pmu` as sister endings. Nothing about their layout was found, and `.pmu` is also a file by [Proel](../p/proel-embroidery.md).

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read and write. The writer stops at 100 points and lowers a pattern that is too wide, without a message |
| [Ink/Stitch](https://github.com/inkstitch/inkstitch) | through pystitch |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EduTechWiki: Stitch format PMV](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Stitch_format_PMV) (archived): the only description found

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 5 files, made with pyembroidery and not with a program by Brother

## Original software

- Brother's sewing machines with "My Custom Stitch" write it

## Related formats

- [Brother PES](../b/brother-embrid-pes.md): Brother's embroidery files

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `#PMV0001` |
| 8 | 36 | copyright line |
| 44 | 56 | settings, mostly 0. Among them are shifts of the length and the width setting, 1 signed byte each, and a shift left or right of 2 bytes |
| 100 | | blocks of points |

EduTechWiki's text puts the shifts at bytes 52, 53 and 74. Its table, added up with the 8 bytes of the mark, gives 53, 54 and 75.

A block is the number of points, 2 bytes, the number of bytes, 2 bytes, and 2 bytes for each point:

| Byte | Meaning |
|---|---|
| 0 | step along the cloth from the last point: 6 bits, signed |
| 1 | place across, from the middle of the foot: 5 bits, signed. Only −14 to 14 was seen |

One unit is a quarter of a millimetre. The numbers 0 and 256 in the place of a block end the list. Then come:

| Size | Meaning |
|---|---|
| 16 | not known |
| 2 | 256 |
| 2 | zeros |
| 1 | default entry of the length table |
| 1 | number of entries, usually 18 |
| 4 each | length table: two numbers for each entry, from 0, 0 to 500, 2000 |
| 1 | default entry of the width table |
| 1 | number of entries, usually 15 |
| 4 each | width table: the first number goes up by 50, which is half a millimetre. The second goes up evenly to 28,000 divided by the width of the pattern |
| 2 | 18 (hex 12) in pystitch; EduTechWiki has 12 |
| 16 | zeros |

If the pattern has no width, the width table has the single entry 8192, 1000, and the machine can't change the width.

## Open questions and notes

- What the second numbers of the two tables mean isn't known.
- The width of the pattern isn't in the file; a reader works it out from the points.

## Sources

- Date: not found
- [EduTechWiki: Stitch format PMV](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Stitch_format_PMV)
- [pystitch: `PmvReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/PmvReader.py) and [`PmvWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/PmvWriter.py)
- [pystitch, request 61: PMU and PMX](https://github.com/inkstitch/pystitch/issues/61)
