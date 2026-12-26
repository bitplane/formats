---
id: idraw-postscript
name: "idraw drawing"
also_known_as: ["Unidraw PostScript", "InterViews idraw drawing"]
kinds: ["vector", "raster"]
extensions: ["ps", "eps"]
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["InterViews project, Stanford University", "ivtools"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# idraw drawing

Drawings of idraw, the drawing editor that came with the InterViews toolkit for the X Window System. A file is an ordinary PostScript page that any printer can print. Comments between the commands hold what idraw needs to edit the drawing again, so it can only open files written in this way.

## How to recognise it

A PostScript file with `/IdrawDict` in its first part and a line that starts with `%I Idraw`, followed by the version and the word `Grid`. The writer also puts `%%Creator: unidraw` in the head.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1 | The first form | psformat.h, for all rows |
| 2 | Colour of lines and text | |
| 3 | Repeated data left out | |
| 4 | Background colour, and colours also as RGB values | |
| 5 | Distance of the grid | |
| 6 | Landscape turns the view, not the drawing | |
| 7 | Places of text | |
| 8 | Characters above 127 as `\ddd` | |
| 9 | No `/` before the names of fonts | |
| 10 | The first version based on Unidraw | |
| 11 | Circles and ellipses close their path | |
| 12 | Line widths with a fraction | |
| 13 | Fonts that are carried along | |
| 14 | Line ends and joins | |

## What opens it

| Program | What it does |
|---|---|
| idraw (InterViews, ivtools) | the original editor, reads and writes; public source |
| drawtool (ivtools) | reads and writes; the successor of idraw in ivtools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The list of versions](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/include/Unidraw/Components/psformat.h): what each number stands for.
- [The writer](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/Unidraw/psview.c): head, PostScript procedures and state lines.
- [The reader](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/UniIdraw/idcatalog.c): what idraw looks for when it opens a drawing.
- [Questions and answers about ivtools](https://ivtools.sourceforge.net/ivtools/faq.html): only PostScript made by idraw can be read; pstoedit can turn other PostScript into this form.

## Samples

None recorded yet.

## Original software

- [ivtools](https://ivtools.sourceforge.net/ivtools/), the present home of idraw's code.

## Related formats

None known.

## Technical specification

The file is text. Its parts come in this order:

1. The PostScript head: `%!PS-Adobe-2.0 EPSF-1.2`, `%%Creator`, the fonts, `%%Pages: 1`, `%%BoundingBox`, `%%EndComments`.
2. The dictionary `IdrawDict` with procedures for each kind of object, up to `%%EndProlog`.
3. `%I Idraw`, the version, `Grid` and the distance of the grid in x and y.
4. `%%Page: 1 1`, then the objects, inside one outer `Begin` … `End`.
5. `End %I eop`, `showpage`, `%%Trailer` and `end`.

`%I` is the mark for idraw. For PostScript it starts a comment.

**An object** begins with `Begin %I` and its kind, and ends with `End`. In between are its state and its points. A part of the state that isn't set has the letter `u` and is inherited from the group; `n` means none.

| Lines | Meaning |
| --- | --- |
| `%I b` pattern | brush: the line pattern as a number of 16 bits. The next line has the width, two numbers for an arrow at the start and at the end, the dashes and `SetB` |
| `%I cfg` name | colour of lines and text; the next line has red, green and blue from 0 to 1 and `SetCFg` |
| `%I cbg` name | background colour, the same with `SetCBg` |
| `%I f` name | font by its X11 name; the next line has the PostScript name, the size and `SetF` |
| `%I p` | fill: a grey value and `SetP`, 0 for solid and 1 for clear. Or a pattern as hexadecimal digits in `<` `>`, then `-1 SetP` |
| `%I t` | place: `[ a b c d e f ] concat` |

Text has only colour, font and place.

| Kind | Data |
| --- | --- |
| `Line` | x0 y0 x1 y1 |
| `MLine`, `BSpl` | open line or curve through points |
| `Poly`, `CBSpl` | closed polygon or curve |
| `Rect` | left, bottom, right, top |
| `Circ`, `Elli` | centre and radius, or centre and two radii |
| `Text` | one string in brackets for each line of text |
| `Pict` | a group with a state of its own and further objects |
| `SSten`, `FSten`, `Rast` | bitmaps with and without background, and a grey picture |

A list of points starts with their number, then has the pairs. From version 10 lines and open curves also have a scale for the arrows.

## Open questions and notes

- The repository read is a copy of ivtools' old history. The present one is `vectaport/ivtools`; it has files for AI helpers and many commits marked as written with Claude, so the older copy was used.
- What the numbers after `SSten`, `FSten` and `Rast` mean beyond width and height was not worked out.

## Sources

- Date: the questions and answers of ivtools say that InterViews 3.1 of 1993 had version 10 of the form. The first versions are older.
- [The list of versions](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/include/Unidraw/Components/psformat.h)
- [The writer](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/Unidraw/psview.c)
- [The reader](https://github.com/barak/ivtools-cvs/blob/a813b45771d7bee53a6608e456f44f59175fe4c7/src/UniIdraw/idcatalog.c)
- [Questions and answers about ivtools](https://ivtools.sourceforge.net/ivtools/faq.html)
