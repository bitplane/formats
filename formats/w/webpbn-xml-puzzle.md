---
id: webpbn-xml-puzzle
name: "Paint-by-number puzzle XML (webpbn)"
also_known_as: ["PBN XML", "nonogram XML"]
kinds: ["raster", "vector"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["Jan Wolter"]
first_released: "2007"
date_basis: "sourced"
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

# Paint-by-number puzzle XML (webpbn)

An exchange format for paint-by-number puzzles, also called nonograms or griddlers, from the web site webpbn.com. It can hold the clues, the finished picture as rows of letters, or both. Puzzles on a grid of triangles ("triddlers") are possible too.

## How to recognise it

XML with the document type `pbn` and the root element `puzzleset`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 0.1, 26 July 2007 | first version | description |
| 0.2, 14 January 2009 | `authorid` | description |
| 0.3, 20 January 2009 | more places for `note` | description |

## What opens it

| Program | What it does |
|---|---|
| [pbnsolve](https://webpbn.com/pbnsolve.html) | reads the clues and solves the puzzle; public source |
| webpbn.com | exports its puzzles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The webpbn XML format](http://webpbn.com/pbn_fmt.html): the maker's full description with examples.

## Samples

The description has short examples in its text.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A `puzzleset` holds one or more `puzzle` elements. A `puzzle` has these attributes: `type` (`grid`, which is the default, or `triddler`), `defaultcolor` and `backgroundcolor`.

| Element in `puzzle` | Contents |
| --- | --- |
| `source`, `id`, `title`, `author`, `authorid`, `copyright`, `description`, `note` | texts |
| `color` | a colour as 3 or 6 hexadecimal digits RGB. The attribute `name` is used in clues, `char` in pictures. Two colours with `/` or `\` between them make a cell that is split into two triangles |
| `clues` | the clues in one direction, given by `type`: `columns` or `rows`; for triddlers `topleft`, `top`, `topright`, `bottomleft`, `bottom`, `bottomright` |
| `line` in `clues` | one row or column |
| `count` in `line` | length of a run, with an optional `color`. 0 stands for a clue that can't be read |
| `solution` | a picture; `type` is `goal` (the maker's), `solution` (one that was found) or `saved` (half finished) |

Two colours exist without being declared: `black` (000, letter `X`) and `white` (fff, letter `.`).

**Pictures.** `solution` holds one `image`. Each row starts and ends with `|`, with one letter for each cell. White space doesn't count. In a saved picture `?` is a cell that could still have any colour, and `[245]` is a cell that has one of the colours in the brackets.

In a triddler the ends of a row are `/` or `\`, depending on the slant of the edge there.

## Open questions and notes

None recorded yet.

## Sources

- [The webpbn XML format](http://webpbn.com/pbn_fmt.html)
