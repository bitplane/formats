---
id: glbasic-font
name: "GLBasic font settings"
also_known_as: ["GLFONT"]
kinds: ["font"]
extensions: ["glfont"]
mime_types: []
platforms: ["Windows"]
developers: ["Dream Design Entertainment Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation"]
---

# GLBasic font settings

Settings for a bitmap font that is made for games in GLBasic, a programming language. The file says which font of the computer to use and how to draw it. The picture with the letters is saved apart.

## How to recognise it

Text that starts with `[FontStyle]`, according to a TrID definition made from seven files. It has words such as `FORCEDHEIGHT`, `OUTPUTPNG`, `FONTFACE`, `FONTSIZE` and `SAVENAME`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GLBasic](https://www.glbasic.com) | the programming language; which of its tools writes the file is not known |

## Documentation

- [TrID: GLBasic font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/glfont.trid.xml): the first bytes and the words in the file
- [Wikipedia: GLBasic](https://en.wikipedia.org/wiki/GLBasic): the language, its maker and its versions
- [GLBasic Programmers Reference Guide, second edition](https://archive.org/details/glbasic-programmers-reference-guide-second-edition), Nicholas J. Kingsley, 2011: a book on the language. Whether it describes the font files was not checked

## Samples

- In a repository of games written in GLBasic: [`Smalfont.glfont`](https://github.com/metzzo/123-basic/blob/a21019645303c951f7b2b4fe0cb1a2c52d04b5d7/Tests/JumpIt/JumpIt.app/Media/Smalfont.glfont) (351 bytes), [`Smalfont2.glfont`](https://github.com/metzzo/123-basic/blob/a21019645303c951f7b2b4fe0cb1a2c52d04b5d7/Tests/JumpIt/JumpIt.app/Media/Smalfont2.glfont) (327 bytes), beside the picture `smalfont.png` that the first one names

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A text file with a heading in square brackets and one setting on each line.

## Open questions and notes

That the picture is saved apart follows from the words `OUTPUTPNG` and `SAVENAME`; in the sample `SaveName` is the path of a PNG file that stands in the same folder.

## Sources

- Date: no source
- [TrID: GLBasic font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/glfont.trid.xml)
- [Wikipedia: GLBasic](https://en.wikipedia.org/wiki/GLBasic)
