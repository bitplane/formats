---
id: msx2-gl-sh
name: "MSX2 GL / SH"
also_known_as: ["MSX2+ GLA / GLB / GLC / GLS screen", "MSX BASIC COPY file"]
kinds: ["raster"]
extensions: ["gl5", "gl6", "gl7", "gl8", "sh5", "sh6", "sh7", "sh8", "gla", "glb", "glc", "gls", "sha", "shb", "shc", "cpy", "cp5", "cp6", "cp7", "cp8", "cpa", "cpc"]
mime_types: []
platforms: ["MSX2", "MSX2+"]
developers: []
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glc", "gls"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MSX2 GL / SH

Pieces of pictures from MSX2 computers, of any size. The `COPY` command of MSX BASIC writes them, and the paint program Graph Saurus gave them the extension `.gl`. The number in the extension is the screen mode.

## How to recognise it

There is no signature. The first four bytes are the width and the height, and the length of the file fits them.

## Versions and variants

### MSX2+ kinds (`.gla`, `.glb`, `.glc`, `.gls`)

Pieces of pictures from MSX2+ computers, of any size, with up to 19,268 colours.

How to recognise it: There is no signature. The first four bytes are the width and the height, and the length of the file is width × height + 4.

Date: ~1989 (unsourced estimate).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all the kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

[MSX Graphics Viewer](https://github.com/uniskie/MSX_MISC_TOOLS/tree/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE), an open viewer for the browser by uniskie, reads `.gl5` to `.gl8`, `.gla`, `.glc` and `.gls`. For the same files with other names it knows `.cpy` and `.cp5` to `.cp8`, `.cpa` and `.cpc`.

## Documentation

- [MSX2 Technical Handbook, chapter 2](https://github.com/Konamiman/MSX2-Technical-Handbook/blob/43959e9065ce05e8a74306f5315365e94b92f2c1/md/Chapter2.md) ([as a web page](https://konamiman.github.io/MSX2-Technical-Handbook/md/Chapter2.html)): the `COPY` command and the layout of its data (figure 2.4).
- [An article about MSX Graphics Viewer](https://note.com/unimsx/n/n35f1acdf7dc0) by uniskie (Japanese): such files are written by the `COPY` command of MSX BASIC, and `.gl` is the name that the paint program Graph Saurus gives them.
- [The viewer's manual](https://github.com/uniskie/MSX_MISC_TOOLS/blob/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE/html/readMe.md) (Japanese): the extensions for each screen mode. It says that Graph Saurus itself uses `.gl5`, `.gl7`, `.gl8` and `.gls`, and that `.gl6`, `.gla` and `.glc` were only named in the same style.

## Samples

- [dexvert samples: glc](https://sembiance.com/fileFormatSamples/image/glc/)
- [dexvert samples: gls](https://sembiance.com/fileFormatSamples/image/gls/)

## Original software

The `COPY` command of MSX BASIC writes such files on every MSX2. The paint program [Graph Saurus](../g/graph-saurus.md) saves them too.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): whole screens
- [Graph Saurus](../g/graph-saurus.md): whole screens of the paint program
- [MSX2 Dynamic Publisher](../m/msx2-dynamic-publisher.md): its stamps have the layout of the screen 6 kind

## Technical specification

From the MSX2 Technical Handbook and RECOIL's source, which agree. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | | pixels, without gaps between the rows; the leftmost pixel is in the highest bits |

| Kind | Pixels |
|---|---|
| 5, 7 | four bits; the colours are in a file with the same name and `.pl5` or `.pl7` |
| 6 | two bits |
| 8 | eight bits: three for green, three for red, two for blue |

If the pixels don't fill the last byte, the rest of its bits are 0.

### MSX2+ kinds (`.gla`, `.glb`, `.glc`, `.gls`)

From RECOIL's source. Little-endian: two bytes for the width, two for the height, then one byte per pixel. Four pixels in a row share their colour ("YJK") and differ in brightness. The brightness Y is in the highest 5 bits of each byte. The lowest 3 bits of the first and second byte are the low and the high half of K, those of the third and fourth of J; both are signed numbers of 6 bits. Red is Y + J, green Y + K, and blue (5 × Y − 2 × J − K + 2) ÷ 4, each kept between 0 and 31.

`.gla`, `.glb`, `.sha` and `.shb` files are for screen 10, where single pixels can have one of 16 colours instead: if bit 3 is set, the highest 4 bits are its number. These colours may be in a file with the same name and `.pla`. The others are for screen 12.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8018](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8018)
- [recoil: `recoil.fu` line 8220](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8220)
- [MSX2 Technical Handbook, chapter 2](https://github.com/Konamiman/MSX2-Technical-Handbook/blob/43959e9065ce05e8a74306f5315365e94b92f2c1/md/Chapter2.md)
- [as a web page](https://konamiman.github.io/MSX2-Technical-Handbook/md/Chapter2.html)
- [An article about MSX Graphics Viewer](https://note.com/unimsx/n/n35f1acdf7dc0)
- [The viewer's manual](https://github.com/uniskie/MSX_MISC_TOOLS/blob/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE/html/readMe.md)
