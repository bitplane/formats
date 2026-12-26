---
id: notewriter-score
name: "NoteWriter score"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Keith Hamel"]
first_released: "<=1988"
date_basis: "sourced limit: the program came out late in 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "software that opens it", "second reader"]
---

# NoteWriter score

Sheet music made with NoteWriter, a Macintosh program by the composer Keith Hamel. It treats the page of music as a drawing, and has been called the MacDraw of music. NoteAbilityPro took its place around 1996.

## How to recognise it

The file begins with a header of 366 bytes. Tyler Thorsted suggests this signature for it: hex `00 30`, eight bytes of any value, `00 08 00 17`, twelve bytes of any value, then `00 01 00 02`. In the header, `00 30` stands at offset 164.

## Versions and variants

A first form of the file was replaced soon after the program came out. Nothing more is known about that form.

## What opens it

No program for current systems was found.

## Documentation

- [NoteWriter](https://preservation.tylerthorsted.com/2026/10/23/notewriter/) by Tyler Thorsted (2026), with parts of the documentation that Keith Hamel gave him

## Samples

None recorded yet.

## Original software

NoteWriter and NoteWriter II for the Macintosh.

## Related formats

None known.

## Technical specification

Only parts of the header are known, all from one description. Values are big-endian, which follows from the dumps shown there.

| Offset | Size | Value |
|---|---|---|
| 164 | 2 | Default indent, usually hex `0030` |
| 168 | 2 | Number of staves |
| 174 | 4 | Top and left of the outer rectangle, usually hex `0008 0017` |
| 190 | 2 | Always 1 |
| 192 | 2 | Version of the Macintosh form, 2 |
| 364 | 2 | Number of pages |

The notes and the other drawing follow the header. Their layout isn't given.

## Open questions and notes

- The offset of the number of pages is worked out: the source says that it is the last two bytes of the header.

## Sources

- [NoteWriter](https://preservation.tylerthorsted.com/2026/10/23/notewriter/)
