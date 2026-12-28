---
id: metafont-source
name: "Metafont source"
also_known_as: ["METAFONT"]
kinds: ["font"]
extensions: ["mf"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Donald Knuth"]
first_released: "1979"
date_basis: "first version: Wikipedia; the language was made anew in 1984"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["MIME type"]
---

# Metafont source

Source text of a font in Donald Knuth's language Metafont. The letters are drawn with pens along curves, and their points are set by equations. The program makes a bitmap font for one printer or screen from it. It can also write the widths of the letters for TeX.

## How to recognise it

Plain text without a signature. A `%` starts a comment. The extension is `.mf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [METAFONT](https://ctan.org/pkg/metafont) | the program itself, with its source; also part of TeX Live and MiKTeX |

## Documentation

- [CTAN: METAFONT](https://ctan.org/pkg/metafont): the package, with the source of *The METAFONTbook*
- [Wikipedia: Metafont](https://en.wikipedia.org/wiki/Metafont): the language, the files and the history

## Samples

- [CTAN: `systems/knuth/dist/mf`](https://ctan.org/tex-archive/systems/knuth/dist/mf): the original files of the program

## Original software

None recorded yet.

## Related formats

- [METAFONT generic font (GF)](../m/metafont-gf.md): the bitmap font that the program writes
- [PK bitmap font (TeX)](../p/pk-bitmap-font.md): the packed form of it
- [TeX font metric (TFM)](../t/tex-font-metric.md): the widths of the letters
- [MetaPost mpx](../m/metapost-mpx.md): a file of MetaPost, a language for drawings that came from this one

## Technical specification

The language is described in *The METAFONTbook*. A file `name.mf` gives `name.2602gf` or another number for the resolution, and `name.tfm` with the widths.

## Open questions and notes

The tool `mft` from the package [mfware](https://ctan.org/pkg/mfware) prints such source text neatly.

## Sources

- [CTAN: METAFONT](https://ctan.org/pkg/metafont)
- [Wikipedia: Metafont](https://en.wikipedia.org/wiki/Metafont)
