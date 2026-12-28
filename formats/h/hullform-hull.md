---
id: hullform-hull
name: "Hullform hull"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["hud"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Blue Peter Marine Systems"]
first_released: "<=1991"
date_basis: "sourced limit: the manual of version 3"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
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

No open reader was found. Hullform (closed) opens them. Version 6 can write [DXF](../d/dxf-drawing-interchange-format.md), but its demo has the command and writes nothing. Version 3 has no DXF. It writes the points of the sections as text, and plots in HPGL.

## Documentation

The manual of version 3, `HULLFORM.TXT` in its package, describes the file on pages 7 and 8 and the shape of the curves on pages 2 and 3.

## Samples

- 12 hulls of version 3 in [`hullf328.zip`](https://discmaster.textfiles.com/browse/10847/Simtel-MSDOS-Mar1998-CD2.iso/disc2/cad/hullf328.zip)
- 8 hulls of version 6 in [`hullf632.zip`](https://discmaster.textfiles.com/browse/10847/Simtel-MSDOS-Mar1998-CD2.iso/disc2/cad/hullf632.zip)

## Original software

- Version 3 and the demo of version 6 are in the packages above. The demo can't save. Version 7 for Windows is in [`hullf709.zip`](https://discmaster.textfiles.com/browse/820/Monster%20Media%27s%20Windows%20Collection%20II%20%28Monster%20Media%29%20%281996%29.ISO/cad/hullf709.zip)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

Numbers are separated by spaces, and how they are spread over the lines doesn't matter.

### First line

| Number | Meaning |
|---|---|
| 1 | displacement, typed in or worked out by the program, whichever came last. Version 3 saves it with one decimal in every unit, so 0.429 tons becomes `.4` |
| 2, 3 | centre of mass, along the hull and up or down |
| 4 | units: 1 metres and kilograms, 2 metres and tonnes, 3 feet and pounds, 4 feet and tons of 2240 pounds |
| 5 | number of hull lines, with those of the tanks |
| 6 | the line that forms the stem |
| 7, 8 | version 6 only: a sloping transom, its distance above the keel at the stern and its angle forward from upright, in degrees. Both are 0 if there is none |
| 9 | version 6 only: probably the version of the file. With 1 there is no list at the end, with 2 there is |

### Sections

A hull is a row of cross-sections, and lines that run lengthwise through them. Line 1 is the top edge, and the last one is the keel, or the inner top edge in a catamaran.

Each section has its position along the hull, growing from bow to stern, and four numbers for each line:

1. the distance from the middle
2. the height, which grows downwards. The waterline is 0
3. the side control
4. the vertical control

**The first section is different: it is the stem, seen from the side.** Its first number is not a distance from the middle but how far the stem runs forward of the section's position. A stem at 0 with 0.3 on line 1 starts at -0.3. Drawn across the boat, it gives a wrong, blunt bow. The stem stands in the middle of the boat. In a catamaran it stands in each hull, as far out as the stem line is in the next section. A hull with a flat front has a stem of zeros just before its first real section.

Only one side is stored; the other is its mirror image. There can be several sections at the same position, for a step such as the end of a keel. Lines can meet: a fin keel has no height where there is no fin.

### Shape between the lines

Within a section, the curve from one line to the next is a quadratic Bézier. Its ends are the points on the two lines, *a* and *b*, and its middle control point is worked out like this:

- the height is *b* + vertical control × (*a* − *b*)
- the distance from the middle is found by carrying the previous curve on, straight in its last direction, to that height, and adding the side control. The first curve of a section starts out vertically

So a vertical control of 1 makes a straight side with a corner, and a side control of 0 with a smaller vertical control a smooth passage.

### Shape between the sections

The program draws straight lines from section to section and works out volumes in straight steps. When it cuts a hull into new sections, it puts a natural cubic spline through each of the four numbers along each line. The spline starts at the stem, at the first position less the distance forward, with 0 as the distance from the middle.

### End of a version 6 file

Two records in the shape of sections follow the last section, with positions that start again at 0. They are not part of the hull. They hold the factors for the curvature of each line at its ends, four for each line, first for the bow and then for the stern.

Some files then have the words `line ends`, and for each line its first and last section, counted from 0. Outside them the line doesn't exist. Its numbers there are leftovers, so leave them out.

Then come the number of tanks, one line for each tank, and one more line. Each begins with the number of the last line before the tank, and the last one with the number of all lines. With `3 1 2 100.0000 1.0000` and then `7 0 0 0.0000 0.0000`, lines 4 to 7 are a tank and not part of the hull. The last number is the specific gravity of the contents, and the one before it how full the tank is, as a percentage or a volume.

## Open questions and notes

- All 20 samples were read to the end and drawn, and look like the boats they are named for. So do hulls with known sizes made with version 3.28. The curve above agrees with the program's own points for nine of those to 0.0002 at 413 points, and the stem with the two plots that were compared, of a dinghy and a catamaran. `DRUM.HUD` is a round drum of radius 1, and its curves have a radius of 1.0000 to 1.0007
- The volume below the waterline was worked out and compared with the displacement in the first line. It is 119.8 tons in one Baltimore clipper and 119.5 in the other, and 119.6 is stated. The dinghy has 243.9 kg and 242.8 stated. Others differ by a lot, as the displacement can be typed in. Whether the first section is read as the stem or not changes these volumes by less than 1%
- For two of the known hulls, the volume is 1 to 2% off the program's, and for a catamaran by more
- The number in front of the two records after the last section, where a section has its position. It is mostly 0
- Where the radius of a sloping transom is stored
- The two small numbers in the line of a tank. One of them probably chooses between percentage and volume. A tank was seen in one file only, `BIGTANK.HUD` of version 7, whose ninth number is 5

## Sources

- Manual of Hullform 3.28, in `hullf328.zip`
- Version 6 and the checks: worked out for this page from the samples, December 2026. The added numbers of version 6 were found by opening marked files in its demo
