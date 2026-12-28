---
id: sega-saturn-sg3d
name: "SG3D (Sega Saturn model)"
also_known_as: ["SG3"]
kinds: ["3D model or scene"]
extensions: ["sg3"]
mime_types: []
platforms: ["Windows", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1996"
date_basis: "sourced limit: Sega's description, dated 12 July 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it", "second reader"]
---

# SG3D (Sega Saturn model)

A 3D model for Sega Saturn games, made with Sega's 3D tools for Windows. It holds objects of four-cornered faces, which can hang on each other like the limbs of a body.

## How to recognise it

The letters `SG3D` at the start, then the number 256 in 4 bytes, low byte first.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [SG3D file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sg3d.htm), Sega's description of 1996, translated from Japanese by machine
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm), which tools use which file

## Samples

- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev), a copy of a disc for makers of games. In its `Saturn.zip`: `SAMPLE/SG3_SAM/` has eleven `.SG3` files, such as `HOVER.SG3`, `SONIC3.SG3` and `TORUS.SG3`. `HOVER.SG3` starts as described.

## Original software

Sega's 3D Editor and 3DME for Windows.

## Related formats

- [SGTX (Sega Saturn textures)](../s/sega-saturn-sgtx.md) holds the textures.
- [POF (Sega Saturn model)](../s/sega-saturn-pof.md) and [SEGA 3D (Sega Saturn model as text)](../s/sega-3d-text.md) are other models of Sega's tools.

## Technical specification

Numbers have the low byte first. The file is a row of blocks. Each block has a name of 4 letters, the size of its data in 4 bytes, and the data. "Float" below is a number with a fraction in 4 bytes.

| Block | Data |
|---|---|
| `SG3D` | 256 bytes: version (4 bytes, 11000 hexadecimal), number of objects (4 bytes), 248 reserved bytes |
| `OBJT` | 96 bytes, starts an object, see below |
| `VerF` | corners: 3 floats (x, y, z) each |
| `NorF` | for each corner its normal, a vector of length 1: 3 floats |
| `POLY` | faces: 4 corner numbers of 2 bytes each, clockwise |
| `MoNm` | name of the object, with a zero byte at the end (optional) |
| `SSGr` | for each face 4 numbers of 2 bytes for Gouraud shading (optional) |
| `SSAt` | for each face 12 bytes of attributes (optional) |

`OBJT` has a matrix of 4 x 3 floats, then 3 floats each for shift, rotation (in degrees) and scale. Three numbers of 4 bytes follow: the object's own number, its first child and its next brother. FFFFFFFF hexadecimal means that there is none.

The attributes of a face in `SSAt`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 = one side visible, 1 = both sides |
| 2 | 2 | sorting: 0 = by the middle, 1 = by the nearest point, 2 = by the farthest point |
| 4 | 2 | number of the texture |
| 6 | 2 | colour, 5 bits each for red, green and blue |
| 8 | 4 | switches |

| Bit of the switches | Meaning |
|---|---|
| 0, 1 | flip the texture left to right, top to bottom |
| 3, 4, 5 | draw a texture, a filled face, a line |
| 7 | shading by the program |
| 8 | mesh |
| 9 to 12 | shadow, half brightness, half see-through, Gouraud shading |
| 13, 14 | end code off, see-through pixels off |
| 15 to 20 | 16 colours, 16 colours through a table, 64, 128, 256 and 32,768 colours |
| 21, 22 | inside or outside the window |
| 24 to 28 | light, clipping, palette, near clipping, depth |

Without an `SSAt` block a face has the values 0, 0, 0, C210 and 01100010 hexadecimal.

## Open questions and notes

- The meaning of the switches is taken from their short names in the description, which says that the details stand elsewhere.
- No second reader was seen.

## Sources

- [SG3D file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sg3d.htm)
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm)
- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): the list of files and one sample
