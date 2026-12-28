---
id: animator-pro-col
name: "Autodesk Animator palette (COL)"
also_known_as: ["Animator Pro COL", "Animator colour map"]
kinds: ["raster"]
extensions: ["col"]
mime_types: []
platforms: ["DOS"]
developers: ["Yost Group", "Autodesk"]
first_released: "1989"
date_basis: "sourced: the README of the released source gives 1989 for the first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Autodesk Animator palette (COL)

The palette files of Autodesk Animator and Autodesk Animator Pro, two paint and animation programs for DOS. A file holds the colours only, without a picture. The two programs have a kind each, and Animator Pro reads both.

## How to recognise it

By the length of the file. Exactly 768 bytes is the kind of the first Animator. It has no mark. Any other length is the kind of Animator Pro, which has the bytes `23 B1` at offset 4. With 256 colours it is 776 bytes long.

## Versions and variants

| Kind | Length | Values |
|---|---|---|
| Animator | 768 bytes | 0 to 63 |
| Animator Pro | 8 bytes and 3 for each colour | 0 to 255 |

## What opens it

| Program | What it does |
|---|---|
| [Animator Pro](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/colload.c) (C) | the program itself, whose source was released: reads both kinds and writes the newer one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf): the makers' text, section "COL - Color Map Files"
- [Files of the first Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC): an older text by the makers, section "Palette Files"
- [`colload.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/colload.c), [`colsave.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/colsave.c), [`palread.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/palread.c) and [`palwrite.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/palwrite.c) in the source of Animator Pro
- [Corion's description](https://www.fileformat.info/format/animator-col/corion.htm)

## Samples

- [Image Collection CD of Animator Pro 1.3](https://archive.org/details/autodeskanimatorpror13imagecollectioncd_102595) (1992): 19 palettes in `PALETTES`, such as `CASSATT.COL` and `MONET1.COL`. Those looked up have 776 bytes, the newer kind

## Original software

- [Source of Animator Pro](https://github.com/AnimatorPro/Animator-Pro/blob/b1e3c5abcdaa757bdd758975e83cf088b4290b06/README.markdown)
- [Animator Pro 1.3a](https://archive.org/details/aa-13a), DOS, five disks. Not opened for this page

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the animations of the same programs
- [Animator PIC/CEL](../a/animator-pic-cel.md) and [Animator Pro PIC](../a/animator-pro-pic.md): their pictures, which hold a palette of their own
- [Daggerfall palettes (PAL, COL)](../d/daggerfall-palette.md): a game whose `.col` files have the layout of Animator Pro
- [Redguard palette (COL)](../r/redguard-col.md): another game with `.col` palettes
- [Autodesk Animator polygon (PLY)](../a/animator-polygon.md) and [Animator Pro tween (TWE)](../a/animator-tween.md): other small files of these programs

## Technical specification

Numbers have the low byte first. Colours are 3 bytes each: red, green, blue.

**Animator:** 256 colours from the first byte on, 768 bytes in all. The values go from 0 to 63, as in the VGA palette. Animator Pro shifts them up when it loads them.

**Animator Pro:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the file, with this head |
| 4 | 2 | mark, B123h |
| 6 | 2 | version, 0 |
| 8 | 3 each | the colours, 0 to 255 |

The number of colours is the length minus 8, divided by 3. It is usually 256, but the makers say not to rely on it. If the division leaves a rest, the file is damaged. The program refuses versions other than 0.

## Open questions and notes

- The program looks at the length 768 first. A file of Animator Pro can't have that length, since 760 can't be divided by 3.
- The reader of Animator Pro checks the number of colours but then asks for a full palette, so a shorter file may fail there although the makers' text allows it. Nobody has tried this for this page.

## Sources

- Date: <https://github.com/AnimatorPro/Animator-Pro/blob/b1e3c5abcdaa757bdd758975e83cf088b4290b06/README.markdown>
- [Animator Pro File Formats](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/PJFILES2.rtf)
- [Files of the first Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC)
- [`colload.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/colload.c)
- [`colsave.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/colsave.c)
- [`palread.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/palread.c)
- [`palwrite.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/pjhigh/palwrite.c)
- [Corion's description](https://www.fileformat.info/format/animator-col/corion.htm)
- File list of the [Image Collection CD](https://archive.org/details/autodeskanimatorpror13imagecollectioncd_102595)
