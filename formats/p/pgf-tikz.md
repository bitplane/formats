---
id: pgf-tikz
name: "PGF/TikZ"
also_known_as: ["Portable Graphics Format", "TikZ picture"]
kinds: ["vector"]
extensions: ["pgf", "tikz"]
mime_types: []
platforms: []
developers: ["Till Tantau", "Christian Feuersänger"]
first_released: "2005"
date_basis: "sourced: Wikipedia, PGF/TikZ"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# PGF/TikZ

Drawings written as TeX commands. PGF is the lower level with simple commands for paths and colours. TikZ is the language above it that people write by hand. Programs such as Matplotlib write plots as PGF so that a document can take them in with its own fonts.

## How to recognise it

It is text, without a fixed start.

- `\begin{pgfpicture}` or `\begin{tikzpicture}` begins a picture.
- Many commands start with `\pgf`.
- Files by Matplotlib start with `%% Creator: Matplotlib, PGF backend`.

## Versions and variants

- **TikZ**: short commands such as `\draw (0,0) -- (1,0) -- (1,1) -- cycle;`.
- **PGF, basic layer**: one command for each step. This is what programs write.
- **PGF, system layer**: commands that begin with `\pgfsys@`. They are turned into the language of each output program, such as pdfTeX or dvips.

## What opens it

| Program | What it does |
|---|---|
| [PGF/TikZ](https://ctan.org/pkg/pgf) | open source; the macros for TeX, which draw the pictures |
| [Matplotlib](https://github.com/matplotlib/matplotlib) | open source; writes PGF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Introduction](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-introduction.tex) of the PGF manual: the layers and the reasons for them.
- [Constructing paths](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-base-paths.tex) and [design of the basic layer](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-base-design.tex) in the same manual.
- [backend_pgf.py](https://github.com/matplotlib/matplotlib/blob/bcf18b1b9ed6f6dc1b52585e013e15b7f0f75f60/lib/matplotlib/backends/backend_pgf.py), the writer in Matplotlib.

## Samples

None recorded yet.

## Original software

PGF and TikZ, packages for TeX and LaTeX. Till Tantau did most of the work until 2018, then Henri Menke.

## Related formats

- [MetaPost mpx](../m/metapost-mpx.md): MetaPost, an older way to draw for TeX.
- [LaTeX-CAD](../l/latex-cad.md): a drawing program that writes LaTeX pictures.

## Technical specification

The file is a program for TeX. In general only TeX can draw it, because it can hold any macro. Files by programs keep to a small set of commands and can be read as a simple list.

**Files by Matplotlib**

1. Comments: who made the file, how to take it into a document, and the packages that it needs.
2. `\begingroup`, `\makeatletter`, `\begin{pgfpicture}`.
3. A rectangle of the size of the picture, used as bounding box and as clip.
4. The drawing.
5. `\end{pgfpicture}`, `\makeatother`, `\endgroup`.

Every line ends with `%`, so that TeX sees no blanks between them. Positions are inches (`in`) from the lower left corner. Line widths are TeX points (`pt`, 72.27 to an inch).

| Command | Meaning |
|---|---|
| `\begin{pgfscope}`, `\end{pgfscope}` | save and restore the state |
| `\pgfpathmoveto{P}`, `\pgfpathlineto{P}` | start a path, line to a point |
| `\pgfpathcurveto{A}{B}{P}` | Bézier curve with control points A and B |
| `\pgfpathquadraticcurveto{A}{P}` | curve with one control point |
| `\pgfpathclose` | close the path |
| `\pgfpathrectangle{P}{S}` | rectangle: corner and size |
| `\pgfqpoint{x}{y}` | a point |
| `\pgfusepath{stroke,fill}` | paint the path. Also `clip` |
| `\definecolor{name}{rgb}{r,g,b}` | a colour, 0 to 1 |
| `\pgfsetfillcolor`, `\pgfsetstrokecolor`, `\pgfsetfillopacity`, `\pgfsetstrokeopacity` | colours and opacity |
| `\pgfsetlinewidth`, `\pgfsetdash{...}{offset}` | width and dashes |
| `\pgfsetbuttcap`, `\pgfsetroundcap`, `\pgfsetrectcap` | line ends |
| `\pgfsetmiterjoin`, `\pgfsetroundjoin`, `\pgfsetbeveljoin` | corners |
| `\pgftext[x=..,y=..,left,base,rotate=..]{text}` | text, set by TeX |
| `\pgfsys@defobject`, `\pgfsys@useobject` | define a marker once and use it many times |

Pixel pictures are not in the file. They are saved beside it as `<name>-img0.png`, `<name>-img1.png` and so on, and the file names them.

The manual has more path commands, for example `\pgfpatharc`, `\pgfpathellipse`, `\pgfpathcircle`, `\pgfpathgrid`, `\pgfpathparabola` and `\pgfpathsine`.

## Open questions and notes

- TeX cannot hold large numbers, so Matplotlib cuts paths off outside 16383 points.
- Three unrelated picture formats are also called PGF: [PGF (Progressive Graphics File)](../p/pgf-progressive-graphics-file.md), [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md) and [The Time Warp of Dr. Brain PGF pictures](../d/dr-brain-pgf.md).

## Sources

- [Introduction](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-introduction.tex)
- [Constructing paths](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-base-paths.tex)
- [design of the basic layer](https://github.com/pgf-tikz/pgf/blob/f7bdae8df96bf809cc5f402f7c34b82aa174d83e/doc/generic/pgf/pgfmanual-en-base-design.tex)
- [backend_pgf.py](https://github.com/matplotlib/matplotlib/blob/bcf18b1b9ed6f6dc1b52585e013e15b7f0f75f60/lib/matplotlib/backends/backend_pgf.py)
