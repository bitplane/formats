---
id: rpdl-ricoh
name: "RPDL (Ricoh)"
also_known_as: ["Ricoh Page Description Language"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Ricoh"]
first_released: "<=2002"
date_basis: "sourced limit: the paper on the printer IPSiO Color 8100 in Ricoh's technical report no. 28"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples"]
---

# RPDL (Ricoh)

A language of Ricoh's laser printers in Japan. Text and bitmaps are placed on the page with commands that start with two control bytes.

## How to recognise it

Commands that start with the bytes 1B 12 (hex). A job made by Ghostscript starts with 1B 12, `!@R00`, 1B and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Ricoh printers | print the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevrpdl.c) (C) | writes it (device `rpdl`); does not read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- "RPDL command reference", No. 307029, Ricoh: named by Undocumented Printing; no copy found
- [Undocumented Printing: RPDL](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/rpdl), archived: names the manual
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevrpdl.c): `contrib/japanese/gdevrpdl.c`, source of a writer
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c): `contrib/lips4/gdevlips.c`, the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RPCS (Ricoh)](../r/rpcs-ricoh.md): Ricoh's later language
- [CaPSL and LIPS (Canon printer languages)](../c/capsl-lips.md): its method 9 is the same packing

## Technical specification

From the Ghostscript writer; only the parts it uses. `ESC` is the byte 1B (hex) and `DC2` the byte 12. Many commands end with a space.

| Command | Meaning |
|---|---|
| `ESC DC2 !@R00 ESC SP` | change to RPDL (`SP` is a space) |
| `ESC DC2 YA04,n SP` | dots per inch: 1 = 400, 2 = 240, 3 = 600 |
| `ESC DC2 YW,n SP` | unit for pictures, with the same numbers |
| `ESC DC2 51@A4 ESC SP` | paper, here A4; `A4R` for the other direction |
| `ESC DC2 D1 SP`, `D2` | page upright, sideways |
| `ESC DC2 N n SP` | number of copies |
| `ESC DC2 G3,...@` | a bitmap |
| 0C (hex) | end of the page |

**Bitmap**: `G3,width,height,,method,x,y,length@` and then the data. *Width* and *height* are in dots; the width is a multiple of 8. *x* and *y* give the top left corner in dots, or in 1/720 inch when the printer is set to 240 dots per inch. A 1 bit is black and the highest bit is the left dot.

- Method 4: packed, with *length* bytes of data. A byte stands for itself; when the same byte comes twice, a third byte says how many more of it follow.
- With no method and no length, width / 8 × height plain bytes follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Ricoh Technical Report no. 28](https://jp.ricoh.com/technology/techreport/28/pdf/C2804.pdf), in Japanese: the printer has both RPCS and RPDL
- [Undocumented Printing: RPDL](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/rpdl)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevrpdl.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c)
