---
id: hullform-hull
name: "Hullform hull"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["hud"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["Blue Peter Marine Systems"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Hullform hull

Boat hulls from Hullform, an Australian program for designing them and working out how they float.

## How to recognise it

A text file of numbers. The first line has six or nine: displacement, two positions, and then small whole numbers for the units, the number of hull lines and the stem line. Each section after it takes 1 + 4 × *lines* numbers.

## Versions and variants

- Version 3 (manual of 1991): six numbers in the first line, and nothing after the last section
- Version 6: nine numbers in the first line, two more records after the last section, and in some files a list that starts with `line ends`

Version 7 for Windows comes with a sample of the same name and length as one from version 6.

## What opens it

No open reader was found. Hullform (closed) opens them, and version 6 can write [DXF](../d/dxf-drawing-interchange-format.md).

## Documentation

The manual of version 3, `HULLFORM.TXT` in its package, describes the file on pages 7 and 8 and the shape of the curves on pages 2 and 3.

## Samples

- 12 hulls of version 3 in [`hullf328.zip`](https://discmaster.textfiles.com/browse/10847/Simtel-MSDOS-Mar1998-CD2.iso/disc2/cad/hullf328.zip)
- 8 hulls of version 6 in [`hullf632.zip`](https://discmaster.textfiles.com/browse/10847/Simtel-MSDOS-Mar1998-CD2.iso/disc2/cad/hullf632.zip)

## Original software

- Both versions are in the packages above. Version 7 for Windows is in [`hullf709.zip`](https://discmaster.textfiles.com/browse/820/Monster%20Media%27s%20Windows%20Collection%20II%20%28Monster%20Media%29%20%281996%29.ISO/cad/hullf709.zip)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Numbers are separated by spaces, and how they are spread over the lines doesn't matter.

### First line

| Number | Meaning |
|---|---|
| 1 | displacement |
| 2, 3 | centre of mass, along the hull and up or down |
| 4 | units: 1 metres and kilograms, 2 metres and tonnes, 4 feet and tons. 3 is probably feet and pounds |
| 5 | number of hull lines |
| 6 | the line that forms the stem |
| 7 to 9 | version 6 only, not worked out. The ninth is 1 or 2, and 2 goes with the list at the end |

### Sections

A hull is a row of cross-sections, and lines that run lengthwise through them. Line 1 is the top edge, and the last one is the keel.

Each section has its position along the hull, growing from bow to stern, and four numbers for each line:

1. the distance from the middle
2. the height, which grows downwards. The waterline is 0
3. the side control
4. the vertical control

Only one side is stored; the other is its mirror image. There can be several sections at the same position, for a step such as the end of a keel. Lines can meet: a fin keel has no height where there is no fin.

### Shape between the lines

Within a section, the curve from one line to the next is a quadratic Bézier. Its ends are the points on the two lines, *a* and *b*, and its middle control point is worked out like this:

- the height is *b* + vertical control × (*a* − *b*)
- the distance from the middle is found by carrying the previous curve on, straight in its last direction, to that height, and adding the side control. The first curve of a section starts out vertically

So a vertical control of 1 makes a straight side with a corner, and a side control of 0 with a smaller vertical control a smooth passage.

### End of a version 6 file

Two records in the shape of sections follow the last section, with positions that start again at 0. They are not part of the hull. Some files then have the words `line ends`, two whole numbers for each hull line, probably its first and last section, a 0, and a line with the number of hull lines and three more numbers.

## Open questions and notes

- All 20 samples were read to the end and drawn, and look like the boats they are named for. `DRUM.HUD` is a round drum of radius 1, and its curves have a radius of 1.0000 to 1.0007
- The volume below the waterline was worked out and compared with the displacement in the first line. It is 119.8 tons in one Baltimore clipper and 119.5 in the other, and 119.6 is stated. The dinghy has 241.9 kg and 242.8 stated. In others the two differ, as the displacement can be typed in
- How the hull runs between two sections is not stated for drawing. The manual says that volumes are found with straight steps from section to section
- The three added numbers of version 6, and its records after the last section

## Sources

- Manual of Hullform 3.28, in `hullf328.zip`
- Version 6 and the checks: worked out for this page from the samples, December 2026
