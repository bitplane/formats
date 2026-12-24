---
id: madori-windows-plan
name: "Madori Windows floor plan"
also_known_as: ["まどり Windows"]
kinds: ["vector"]
extensions: ["mdw"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "developer"]
---

# Madori Windows floor plan

Floor plans from Madori Windows, a Japanese shareware program for Windows 3.1. A plan is a list of up to 99 pieces, each with a place and a label. The pieces are bitmaps that come with the program: rooms, cupboards, stairs, windows and also photographs.

## How to recognise it

It is plain text in Shift JIS with 109 lines. The first line is the title, the next nine are short numbers, and the other 99 have five commas each.

## Versions and variants

Only files from version 1.42 were seen.

## What opens it

Madori Windows. The pictures of the pieces are needed too, and they are only in the program's folder.

## Documentation

None found.

## Samples

- 38 plans in [Madori Windows 1.42](https://discmaster.textfiles.com/search?q=mdrw142) on DiscMaster, with the bitmaps

## Original software

- [Madori Windows 1.42](https://discmaster.textfiles.com/search?q=mdrw142) on DiscMaster

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples. All 38 plans were read, and the six that were drawn from the bitmaps look right. The program was not run or taken apart.

Line 1 is the title and can hold a note, such as the floor area. Line 2 is 1 and lines 3 to 10 are 0 in all samples. Each line after that is a piece:

    1 , 9 , 1000 , 1800 ,009_,洋室６畳

| Field | Contents |
|---|---|
| 1 | number in the list, 1 to 99. Later pieces cover earlier ones |
| 2 | number of the piece, 0 for an empty place in the list |
| 3, 4 | x and y of its top left corner, with y going down |
| 5 | start of the name of its bitmap |
| 6 | label, written in the middle of the piece |

One pixel of the bitmap is 15 units. The name is the start of a file such as `009_20.BMP`. A room of 3.6 m is 1,200 units wide, so a unit is probably 3 mm. An x and y of 20,000 means that the piece is not shown.

## Open questions and notes

- What lines 2 to 10 are for
- The `20` in the names of the bitmaps

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
