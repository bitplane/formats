---
id: metapost-mpx
name: "MetaPost mpx"
also_known_as: ["MetaPost label pictures", "DVItoMP output"]
kinds: ["vector"]
extensions: ["mpx"]
mime_types: []
platforms: []
developers: ["John D. Hobby"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# MetaPost mpx

Helper file of MetaPost, a language for drawings. It holds the typeset labels of a figure. TeX or troff sets the labels, and a converter turns the result into MetaPost commands. The file is text and is read back by MetaPost itself.

## How to recognise it

The first line is a comment. Two kinds are known:

- `% Written by metapost version ` and the version number
- `% Written by DVItoMP, ` and the version

## Versions and variants

- The older separate programs DVItoMP and DMP wrote the file. Today the code is a part of MetaPost.
- In older files the macro `_s` has five values. In newer ones an extra text for the colour follows.

## What opens it

| Program | What it does |
|---|---|
| [MetaPost](https://ctan.org/pkg/metapost) | open source; makes the file and reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mpxout.w](https://github.com/TeX-Live/texlive-source/blob/94d6c67fc96947d331bccc48f44cfce2441de1ed/texk/web2c/mplibdir/mpxout.w), the source of the writer with comments, in the public domain.
- [MetaPost](https://en.wikipedia.org/wiki/MetaPost), Wikipedia, about the language.

## Samples

- [label.mpx](https://github.com/TeX-Live/texlive-source/blob/94d6c67fc96947d331bccc48f44cfce2441de1ed/texk/web2c/tests/label.mpx), one label with the letters "Ka" (older kind).

## Original software

MetaPost, with its helper programs MakeMPX, DVItoMP and DMP.

## Related formats

- [METAFONT generic font (GF)](../m/metafont-gf.md): output of Metafont, the program that MetaPost was made from.
- [TeX font metric (TFM)](../t/tex-font-metric.md): the font sizes that the labels rely on.
- [PGF/TikZ](../p/pgf-tikz.md): another way to draw in TeX.

## Technical specification

A drawing for MetaPost asks for a label with `btex ... etex`. All labels of a source file are typeset, one on each page, and the mpx file has one picture for each page in the same order. Each picture ends with a line `mpxbreak`.

```
begingroup save _p,_r,_s,_n; picture _p; _p=nullpicture;
string _n[];
vardef _s(expr _t,_f,_m,_x,_y)(text _c)=
  addto _p also _t infont _f scaled _m shifted (_x,_y) _c; enddef;
_n0="cmr10";
_s("Ka",_n0,1.00000,0.0000,0.0000,);
setbounds _p to (0,0.0000)--(12.7301,0.0000)--
 (12.7301,6.8078)--(0,6.8078)--cycle;
_p endgroup
mpxbreak
```

| Line | Meaning |
|---|---|
| `_n0="cmr10"` | name of a font, written where it is first used in the picture |
| `_s("text",_n0,m,x,y,c)` | a string in font `_n0`, `m` times its natural size, at `x`, `y`. `c` is empty or `withcolor ...` |
| `_r(points,w,c)` | a rule, drawn as a line with a round pen of width `w` |
| `setbounds` | the size of the label: width, height and depth. Only when TeX made the text |

Positions are PostScript points (1/72 inch) with y going up. The macros `_s` and `_r` are written only when the picture needs them. Characters that cannot be printed are written as `"&char` with the code of the character.

If troff made the text, there are differences: sizes and places are worked out from troff's units, a string can be slanted or stretched in height, and `setbounds` is missing.

The file has no letter shapes, only font names. MetaPost needs the metric files of the fonts to read it, and the finished picture needs the fonts themselves.

## Open questions and notes

The numbers in the example are from an existing file. The rest of the example follows the writer.

## Sources

- Date: no source
- [mpxout.w](https://github.com/TeX-Live/texlive-source/blob/94d6c67fc96947d331bccc48f44cfce2441de1ed/texk/web2c/mplibdir/mpxout.w)
- [MetaPost](https://en.wikipedia.org/wiki/MetaPost)
