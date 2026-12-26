---
id: nintendo-ds-nns-tga
name: "Nintendo DS texture in TGA or PIC (NNS_Tga, NNS_Pic)"
also_known_as: ["NITRO texture image", "NNS TGA", "NNS PIC"]
kinds: ["texture", "raster"]
extensions: ["tga", "pic"]
mime_types: []
platforms: ["Nintendo DS", "Windows"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "second reader", "documentation"]
---

# Nintendo DS texture in TGA or PIC (NNS_Tga, NNS_Pic)

An ordinary TGA or Softimage PIC picture with a finished Nintendo DS texture hidden behind the pixels. Any program can show the picture, and Nintendo's converters took the texture from the part behind it.

## How to recognise it

- TGA: the ID field after the head starts with `NNS_Tga Ver 1.0`.
- PIC: at offset 8, in the comment, stands `NNS_Pic Ver 1.0`.

The added blocks have marks that start with `nns_`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/texture.c) (Windows, C) | opens and writes the texture in both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md)
- [Softimage PIC](../s/softimage-pic.md)
- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds of the console

## Technical specification

**Where the added part starts.** In a TGA the last 4 bytes of the ID field are its offset in the file. In a PIC it is the number at offset 0x18. Both have the low byte first, although the other numbers of a PIC have the high byte first.

**Blocks.** Each has a mark of 8 letters, a length of 4 bytes that counts these 12 bytes too, and data.

| Mark | Contents |
|---|---|
| `nns_frmt` | texture kind as text: `a3i5`, `palette4`, `palette16`, `palette256`, `tex4x4`, `a5i3` or `direct` |
| `nns_txel` | pixels in the form of the console |
| `nns_pidx` | palette numbers of the blocks, only for `tex4x4` |
| `nns_pnam` | name of the palette |
| `nns_pcol` | colours, 2 bytes each |
| `nns_c0xp` | present if colour 0 is transparent |
| `nns_gnam` | name of the program that wrote the file |
| `nns_gver` | its version |
| `nns_imst` | data of the program iMageStudio |
| `nns_endb` | end |

Width and height are those of the ordinary picture.

## Open questions and notes

- Still to find: documentation by Nintendo

## Sources

- Date: no source
- [NitroPaint: `tga.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/image/tga.c)
- [NitroPaint: `pic.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/image/pic.c)
