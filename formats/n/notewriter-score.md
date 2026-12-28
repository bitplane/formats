---
id: notewriter-score
name: "NoteWriter score"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Keith Hamel", "Passport Designs"]
first_released: "1988"
date_basis: "sourced: MacWEEK of 8 November 1988 says that it shipped the month before"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "software that opens it", "second reader", "original software"]
---

# NoteWriter score

Sheet music made with NoteWriter, a Macintosh program by the composer Keith Hamel, sold by Passport Designs. It treats the page of music as a drawing, and has been called the MacDraw of music. NoteAbilityPro took its place around 1996.

## How to recognise it

The file begins with a header of 366 bytes. Tyler Thorsted suggests this signature for it: hex `00 30`, eight bytes of any value, `00 08 00 17`, twelve bytes of any value, then `00 01 00 02`. In the header, `00 30` stands at offset 164.

## Versions and variants

| Version of the program | When | What is known |
|---|---|---|
| NoteWriter | October 1988 | $295 |
| NoteWriter II | by 1989 | |
| 2.5 | reviewed in September 1990 | $495. Knows nothing of MIDI |

A first form of the file was replaced soon after the program came out. Nothing more is known about that form.

## What opens it

No program for current systems was found. NoteWriter II itself can save a score, or part of one, as MacPaint or EPS.

## Documentation

- [Music and the Macintosh](https://archive.org/details/mac_Music_and_the_Macintosh_1989) (1989), pages 56 to 59: how a score is made
- [Review of NoteWriter II 2.5](https://archive.org/details/MacUser9009September1990/page/n104/mode/1up) in MacUser, September 1990
- [NoteWriter](https://preservation.tylerthorsted.com/2026/10/23/notewriter/) by Tyler Thorsted (2026), with parts of the documentation that Keith Hamel gave him

## Samples

None were found.

## Original software

NoteWriter and NoteWriter II for the Macintosh. No copy was found at archive.org.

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

- [Music and the Macintosh](https://archive.org/details/mac_Music_and_the_Macintosh_1989), 1989
- [MacWEEK, 8 November 1988](https://archive.org/details/mac-week-v-2-n-45/page/20/mode/1up): the date and first price
- [MacUser, September 1990](https://archive.org/details/MacUser9009September1990/page/n104/mode/1up): version 2.5
- [NoteWriter](https://preservation.tylerthorsted.com/2026/10/23/notewriter/)
