---
id: sega-saturn-sgtx
name: "SGTX (Sega Saturn textures)"
also_known_as: ["SGT", "SGTX"]
kinds: ["texture"]
extensions: ["sgt"]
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
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# SGTX (Sega Saturn textures)

A set of textures for 3D models in Sega Saturn games, used by Sega's 3D tools for Windows. The textures belong to a model in an [SG3D](../s/sega-saturn-sg3d.md) file.

## How to recognise it

The letters `SGTX` at the start, then the number 256 in 4 bytes, low byte first.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [SGTX file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_sgtx.htm), Sega's description of 1996, translated from Japanese by machine
- [SG3D file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sg3d.htm), the description of the model file; it explains the blocks and the byte order
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm), which tools use which file

## Samples

None recorded yet.

## Original software

Sega's 3D Editor and 3DME for Windows.

## Related formats

- [SG3D (Sega Saturn model)](../s/sega-saturn-sg3d.md) is the model that uses the textures.
- [STT (Sega Saturn textures)](../s/sega-saturn-stt.md) is another texture format of the same tools.

## Technical specification

Numbers have the low byte first. The file is a row of blocks. Each block has a name of 4 letters, the size of its data in 4 bytes, and the data.

| Block | Data |
|---|---|
| `SGTX` | 256 bytes: version (4 bytes, 10000 hexadecimal), number of textures (4 bytes), 248 reserved bytes |
| `SSTx` | one texture: its number (4 bytes, from 0), width (2 bytes), height (2 bytes), then the pixels row by row |

A pixel has 2 bytes. The textures need not stand in the order of their numbers, and numbers may be missing.

## Open questions and notes

- The description writes the pixel as "1bR5G5B5", so with a set top bit and red highest. The other Saturn formats of Sega put blue highest. Check the colours of a real file.
- The remark about the numbers is hard to follow in the translation. It may only mean that numbers can be missing.
- No file and no second reader was seen.

## Sources

- [SGTX file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_sgtx.htm)
- [SG3D file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sg3d.htm)
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm)
