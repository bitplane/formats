---
id: sega-saturn-stt
name: "STT (Sega Saturn textures)"
also_known_as: []
kinds: ["texture"]
extensions: ["stt"]
mime_types: []
platforms: ["Windows", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1996"
date_basis: "sourced limit: a sample file dated 11 September 1996"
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

# STT (Sega Saturn textures)

A set of up to 999 textures for Sega Saturn models. Sega's Windows program 3DME uses it together with [POF](../s/sega-saturn-pof.md) models.

## How to recognise it

There is no signature. The first 2 bytes are a number from 0 to 5.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [STT file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_stt.htm), Sega's description of 1997, translated from Japanese by machine
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm), which tools use which file

## Samples

- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev), a copy of a disc for makers of games. In its `Saturn.zip`: `SAMPLE/DRIVING2/MAP/TEX/TEX.STT` (eleven textures) and `SAMPLE/SHOOTING/MAP/TEX/TEX.STT`.

## Original software

Sega's 3DME for Windows.

## Related formats

- [POF (Sega Saturn model)](../s/sega-saturn-pof.md) is the model format of the same program.
- [SGTX (Sega Saturn textures)](../s/sega-saturn-sgtx.md) is the older texture format.

## Technical specification

The file has 999 places, numbered 0 to 998, one after another without a header. The description does not state the byte order. In a sample the low byte comes first: read that way, the places fill the file to its last byte. That file ends after 998 places, not 999.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | kind of pixels |
| 2 | 2 | palette information |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | varies | pixels |

If the width is 0 the place is empty, and the next one follows directly after the 8 bytes.

| Kind | Pixels | Size of the pixels |
|---|---|---|
| 0 | 16 colours | width x height + 768 bytes |
| 1 | 16 colours, through a table | width x height + 768 bytes |
| 2 | 64 colours | width x height + 768 bytes |
| 3 | 128 colours | width x height + 768 bytes |
| 4 | 256 colours | width x height + 768 bytes |
| 5 | 32,768 colours | width x height x 2 bytes |

The 768 bytes are 256 x 3, so most likely a palette with 3 bytes per colour.

## Open questions and notes

- Whether the palette stands before or after the pixels is not said, nor the order of its colours.
- No second reader was seen. The sample looked at has only pictures of kind 5.

## Sources

- [STT file format](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_stt.htm)
- [SSSDK format list](https://www.infochunk.com/saturn/segahtml_en/grph/frm/win_sssd.htm)
- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): the list of files with their dates, and one sample
