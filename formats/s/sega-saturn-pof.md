---
id: sega-saturn-pof
name: "POF (Sega Saturn model)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["pof"]
mime_types: []
platforms: ["Windows", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1997"
date_basis: "sourced limit: Sega's description, dated 20 June 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# POF (Sega Saturn model)

A 3D model for Sega Saturn games, used by Sega's Windows program 3DME. It is one list of points and one list of four-cornered faces, with a drawing mode for each face.

## How to recognise it

There is no signature. The size of the file fits the two counts in it: 12 + 12 x points + 20 x faces bytes.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [POF file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_pof.htm), Sega's description of 1997, translated from Japanese by machine
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm), which tools use which file

## Samples

None recorded yet.

## Original software

Sega's 3DME for Windows.

## Related formats

- [STT (Sega Saturn textures)](../s/sega-saturn-stt.md) holds the textures.
- [SG3D (Sega Saturn model)](../s/sega-saturn-sg3d.md) is the other model format of the program.

## Technical specification

The byte order is not stated. "Float" is a number with a fraction in 4 bytes.

| Size | Meaning |
|---|---|
| 2 + 2 | width and height of the grid |
| 2 | highest group number |
| 2 | highest attribute number |
| 2 | number of points |
| 12 each | points: x, y, z as floats |
| 2 | number of faces |
| 20 each | faces |

A face:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | numbers of its four points, 2 bytes each |
| 8 | 2 | group number |
| 10 | 2 | attribute number |
| 12 | 2 | palette information |
| 14 | 2 | texture information |
| 16 | 4 | drawing mode |

The drawing mode, from the highest bit down:

| Bits | Meaning |
|---|---|
| 28 to 31 | colours: 0 = 16, 1 = 16 through a table, 2 = 64, 3 = 128, 4 = 256, 5 = 32,768 |
| 24 to 27 | 0 = face in a palette colour, 1 = face in an RGB colour, 2 and 3 = the same as lines, 4 = texture |
| 20 to 21 | sorting: 1 = by the middle, 3 = by the nearest point |
| 16 | mesh |
| 15 | shadow |
| 14 | half brightness |
| 13 | half see-through |
| 12 | see-through pixels |
| 11 | fast shrinking |
| 10 | end code |
| 9 | window mode |
| 8 | window |
| 7 | near clipping |
| 6 | "depskew", as the translation has it |
| 5 | Gouraud shading worked out by the game |
| 4 | light |

The other bits are not used.

## Open questions and notes

- The bit numbers are read off a drawing with 32 boxes that has suffered in the translation.
- Sorting value 2 is missing from the description.
- No file and no second reader was seen.

## Sources

- [POF file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_pof.htm)
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm)
