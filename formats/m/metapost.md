---
id: metapost
name: "MetaPost source (MP)"
also_known_as: ["MetaPost", "mpost"]
kinds: ["vector"]
extensions: ["mp"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["John D. Hobby", "MetaPost team"]
first_released: "1994"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/MetaPost), \"First appeared\""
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

# MetaPost source (MP)

Drawings written as a program. The language comes from Knuth's Metafont, but it makes line drawings for documents in place of fonts. LuaTeX has the program built in.

## How to recognise it

It is text without a mark. Most files have lines with `beginfig(` and `endfig`, and finish with `end` or `bye`. A percent sign begins a comment.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MetaPost](https://ctan.org/pkg/metapost) (C) | turns the source into PostScript, SVG or PNG; public source, also part of TeX Live and MiKTeX |

## Documentation

- [MetaPost, a user's manual](http://ftp.math.utah.edu/pub/ctan/tex-archive/systems/doc/metapost/mpman.pdf) (PDF), by John D. Hobby and the MetaPost team: the whole language
- [An older manual](https://archive.org/details/manualzilla-id-6868158), for version 0.9
- [CTAN: MetaPost](https://ctan.org/pkg/metapost): the package, its people and its licence
- [Wikipedia: MetaPost](https://en.wikipedia.org/wiki/MetaPost): history and an example

## Samples

- [figs.mp](https://github.com/blipvert/metapost/blob/9f95ddf3c7ac9f1a7c93cd55db40c6907ece3cca/manual/figs.mp), the drawings of Hobby's manual

## Original software

- [MetaPost on CTAN](https://ctan.org/pkg/metapost), free.
- [Copy of its source repository](https://github.com/blipvert/metapost/tree/9f95ddf3c7ac9f1a7c93cd55db40c6907ece3cca).

None of them was opened for this page.

## Related formats

- [Metafont source](../m/metafont-source.md): the language it comes from
- [MetaPost mpx](../m/metapost-mpx.md): the labels that TeX has set for a MetaPost drawing
- [Asymptote drawing](../a/asymptote.md): a later language of the same kind

## Technical specification

A file can hold many drawings. The lines between `beginfig(1);` and `endfig;` make one drawing. From `fig.mp` this gives by default a file `fig.1`, and the setting `outputtemplate` can choose another name.

| Setting | What it does |
| --- | --- |
| `outputformat` | the kind of picture to write, for example `"svg"` |
| `outputtemplate` | the name of the file, for example `"%j-%c.mps"` |
| `prologues` | how fonts are treated in the PostScript; with 3 the labels look right in other viewers too |

Text between `btex` and `etex` is set by TeX, or by troff. The result is kept beside the drawing in an `.mpx` file.

## Open questions and notes

None recorded yet.

## Sources

- [MetaPost, a user's manual](http://ftp.math.utah.edu/pub/ctan/tex-archive/systems/doc/metapost/mpman.pdf)
- [An older manual](https://archive.org/details/manualzilla-id-6868158)
- [CTAN: MetaPost](https://ctan.org/pkg/metapost)
- [Wikipedia: MetaPost](https://en.wikipedia.org/wiki/MetaPost)
