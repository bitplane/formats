---
id: sgriddler-puzzle
name: "SGriddler puzzle"
also_known_as: ["Griddlers Solver savefile"]
kinds: ["raster", "text or character art"]
extensions: ["sgriddler"]
mime_types: []
platforms: ["Windows"]
developers: ["Juraj Simlovic"]
first_released: "<=2013"
date_basis: "sourced limit: [Griddlers Solver](http://jsimlo.sk/griddlers/) 1.4 of 21 May 2013"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# SGriddler puzzle

A picture puzzle, also called nonogram or paint by number: the clues for each column and row, and the picture. The same file holds a solved, half solved or empty puzzle.

## How to recognise it

The file is text and starts with `MK Version ` and a number, such as `MK Version 3.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NonogramSolverCpp](https://github.com/LiorSinai/NonogramSolverCpp/tree/15273324710f00a6bb014faf24dfb551e82ed69a) (C++, source on GitHub) | reads the size and the clues to solve the puzzle |

## Documentation

- [Griddlers Solver](http://jsimlo.sk/griddlers/): the maker on his text files
- [non_file_reader.cpp](https://github.com/LiorSinai/NonogramSolverCpp/blob/15273324710f00a6bb014faf24dfb551e82ed69a/src/non_file_reader.cpp): the order of the parts

## Samples

- folder `jsimlo-puzzles` in the [source of NonogramSolverCpp](https://github.com/LiorSinai/NonogramSolverCpp/tree/15273324710f00a6bb014faf24dfb551e82ed69a)

## Original software

- [Griddlers Solver 1.4](http://jsimlo.sk/griddlers/) for Windows, at the maker's site

## Related formats

None known.

## Technical specification

1. the line with the version, then an empty line
2. width and height, then an empty line
3. one line for each row of the picture, with `#` for a black and `.` for a white field, then an empty line
4. the clues of the columns, one line each, then an empty line
5. the clues of the rows, one line each

An empty line among the clues means no black field. The reader turns the numbers of each line round.

## Open questions and notes

None recorded yet.

## Sources

- [Griddlers Solver](http://jsimlo.sk/griddlers/)
- [non_file_reader.cpp](https://github.com/LiorSinai/NonogramSolverCpp/blob/15273324710f00a6bb014faf24dfb551e82ed69a/src/non_file_reader.cpp)
