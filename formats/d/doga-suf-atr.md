---
id: doga-suf-atr
name: "DoGA CGA System shape and attribute files (SUF, ATR)"
also_known_as: ["DOGA-L2 model", "DoGA shape file", "PolyEdit file"]
kinds: ["3D model or scene"]
extensions: ["suf", "atr", "frm"]
mime_types: []
platforms: ["Sharp X68000", "NEC PC-98", "Windows"]
developers: ["Project Team DoGA"]
first_released: "<=1993"
date_basis: "limit: the copyright notice in the reader's source code is dated 17 January 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# DoGA CGA System shape and attribute files (SUF, ATR)

Project Team DoGA in Japan makes free and cheap programs for computer animation: the CGA System, whose source code has parts for Sharp's X68000 computer and for Windows, and the DOGA-L series for beginners on Windows. A model is a pair of text files. The `.suf` file holds the shape and the `.atr` file with the same name holds the surfaces ("attributes"). A `.frm` file places shapes, lights and the eye in one picture. PolyEdit is DoGA's polygon modeller.

## How to recognise it

- Plain text. A `.suf` file starts with the words `obj suf`, an `.atr` file with `atr`, a `.frm` file with `fram` or with an `env` block in front of it. A comment may come first.
- Many other formats use the endings `.atr` and `.frm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PolyEdit | DoGA's modeller for Windows, with import and export of DXF, VRML and Direct3D X; its source code is published |
| DOGA-L1, L2 and L3 | DoGA's programs for beginners |
| 3D Object Converter | closed program; lists `suf` and `atr` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source code of PolyEdit, version 1.1.1+T1.2.333, on DoGA's [page of the program](http://doga.jp/2025/programs/polyedit/index.html): the archive `modl_src.lzh` of 9 September 1996. `READER/OBJREAD.C`, `ATRREAD.C`, `FRMREAD.C` and `RSCANNER.C` read the files, `MODEL/FILE.C` and `ATR.C` write them. The comments are in Japanese (Shift-JIS).

## Samples

None recorded yet.

## Original software

- [PolyEdit](http://doga.jp/2025/programs/polyedit/index.html) and the [DOGA-L series](http://doga.jp/2025/programs/dogal/index.html), offered by DoGA.

## Related formats

None known.

## Technical specification

**Words.** The file is a row of words, numbers and the brackets `( ) { }`, separated by blanks or line ends as you like. Comments stand between `/*` and `*/`. A word has at most 31 characters: letters, digits and `_ . + -`. Upper and lower case differ, and the format's own words are in small letters.

**Shape (.suf).**

```
obj suf NAME {
atr SURFACE
prim poly ( x y z  x y z  x y z )
}
```

A file can hold several `obj` blocks, one after the other. Inside a block:

| Word | Meaning |
|---|---|
| `atr NAME` | surface for all following polygons, until the next `atr`. Without one the name is `no` |
| `prim TYPE ( … )` | one polygon with any number of corners |
| `{` … `}` | a group: transformations inside it end with the group. The reader allows ten levels |
| `mov ( x y z )` | move |
| `rotx ( a )`, `roty ( a )`, `rotz ( a )` | turn about an axis, in degrees |
| `scal ( x y z )` | scale |
| `mat ( … )` | matrix of 16 numbers in four rows. The points are row vectors, so the move is in the fourth row. The reader skips the fourth number of each row |
| `parts … ( … )` | use of another shape. PolyEdit's reader knows the word but refuses it |

Each new transformation is applied to the points before the ones that stand above it. In `rotx` a positive angle turns y towards z, in `roty` z towards x, in `rotz` x towards y.

The type of a polygon says what is written for each corner:

| Type | Numbers for each corner |
|---|---|
| `poly` | x y z |
| `shade` | x y z, then the normal x y z |
| `uvpoly` | x y z, then u v |
| `uvshade` | x y z, the normal, then u v |

PolyEdit works with whole numbers and writes coordinates, normals and texture coordinates as such. Its reader also has a function that takes fractions.

**Surfaces (.atr).** Each surface is a block `atr NAME { … }`. The entries can stand in any order, each with its values in round brackets.

| Entry | Values |
|---|---|
| `col` | colour |
| `amb`, `dif` | ambient and diffuse part. 0.5 if the entry is missing |
| `spc` | three values: strength of the highlight, its size, and one more number that PolyEdit calls `h` |
| `tra` | transparency |
| `ref`, `rfr`, `att` | reflection, refraction, attenuation; meaning taken from the names |
| `colormap` | name of the picture for the texture |
| `mapsize`, `mapview`, `mapwind` | four numbers each: u and v of the upper left corner, u and v of the lower right corner |
| `bumpmap` | known to the reader, but not supported |

Every value of the kind "colour" is either one number, which then stands for red, green and blue alike, or `rgb ( r g b )` with numbers from 0 to 1. `hsv ( … )` is a third form.

**Picture (.frm).** `fram { … }` holds `light pal ( colour x y z )` for a parallel light, `eye deg ( angle )` for the angle of view, `target`, transformations as above, and `obj NAME` for each shape. PolyEdit can write the colour of the background in front of it as `env { back ( rgb ( r g b ) ) }`.

## Open questions and notes

- One code base is the only source: the reader and the writer of PolyEdit. A search of GitHub and of the web found no other description and no second reader.
- The reader calls the third colour form `hsv`, but its formula is that of hue, lightness and saturation, with the third number as the lightness. In this version the test for `hsv` comes too late, so the three numbers are used as red, green and blue without a conversion.
- `light`, `point`, `spot`, `glad`, `plt`, `cst` and some 30 more words are in the reader's list of reserved words. What the other DoGA programs do with them was not found.
- The unit of length and the direction of "up" are not stated in what was read. Which side of a polygon is the front is not certain either; a line in the version log says that anticlockwise is the front in the shaded view.
- Whether DOGA-L3 writes the same files was not checked.

## Sources

- [page of the program](http://doga.jp/2025/programs/polyedit/index.html)
