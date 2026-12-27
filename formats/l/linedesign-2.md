---
id: linedesign-2
name: "LINEdesign 2 page (QL)"
also_known_as: ["LineDesign", "Line Design"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Sinclair QL"]
developers: ["PROGS"]
first_released: "<=1994"
date_basis: "sourced limit: a magazine that reports the new version"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# LINEdesign 2 page (QL)

The drawings of LINEdesign, a drawing and page program for the Sinclair QL and later computers with its system. A page holds paths, circles, squares, rectangles, text and bitmaps, singly or in groups.

## How to recognise it

The file starts with the 15 characters `LINEdesign v2.0`, without a zero after them.

## Versions and variants

Only the format of version 2 was found.

## What opens it

| Program | What it does |
|---|---|
| LINEdesign itself | writes and reads its pages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ld.zip on the Sinclair QL pages](https://www.sinclairql.net/djw/docs/formats/ld.zip): a text that lists every object and its fields, without explaining them

## Samples

- [Clip art on the Sinclair QL pages](https://www.sinclairql.net/djw/clipart/index.html): `calldps.zip`, calendar pictures "in Line Design page format"
- [ProWesS and its programs](https://www.sinclairql.net/djw/prowess/index.html): five disks of clip art for the program

## Original software

- [ProWesS and its programs](https://www.sinclairql.net/djw/prowess/index.html): LineDesign 2.07, by the page the last version that runs without ProWesS and now freeware, with its fonts and clip art, and the later version for ProWesS
- [Demo programs](https://www.sinclairql.net/djw/demos/index.html): a demo of version 2.06

None of them was opened for this page.

## Related formats

- [Sinclair QL area save (PIC, PSA)](../q/ql-area-save-pic-psa.md): pictures of the same computer

## Technical specification

The document gives the fields in order, but not the size of its types nor the byte order. It uses `char`, `short`, `long` and `pt`; the last is the type for positions and lengths.

After the 15 characters come two boxes (the box around the page's content and the page size, by their names), each with four `pt`: x and y of the start, x and y of the end. Then a `long` with the number of bitmaps, and each bitmap as a `long` length and that many bytes. The rest of the file, to its end, is a list of objects.

Each object starts with one `char` for its kind:

| Kind | Object | Fields after the kind |
|---|---|---|
| 1 | path | box, attributes, transformation, closed or not, then its points up to a 5 |
| 6 | circle | box, attributes, transformation, centre x and y, radius, cosine and sine of the start, cosine and sine of the end, direction, closed or not |
| 7 | square | box, attributes, transformation, top left x and y, side, radius, direction |
| 8 | rectangle | box, attributes, transformation, top left x and y, two sides, radius, direction |
| 9 | group | box, number of objects (`long`), the objects |
| 10 | heading | box, transformation, fill colour, origin x and y, font size, font name, number of characters (`long`), the characters (`short` each), the space after each in x, and in y |
| 11 | paragraph | box, transformation, fill colour, box of the paragraph, justification, kerning, space between paragraphs, leading, indentation, font size, font name, number of characters, the characters, lines of the drop capital, and its font if that number isn't 0 |
| 14 | bitmap | box, transformation, position x and y, size x and y, screen type, file name, number of colours, the colours, length of the bitmap, index of the bitmap |

- **Attributes:** line thickness (`pt`), filled or not (`char`), colour of the outline and of the filling (`short` each).
- **Transformation:** six `pt`, named xs, yr, xr, ys, xd and yd.
- **Points of a path:** 2 starts a path and has the point and the control point that follows it; 3 is a line and 4 a curve, both with the control point before, the point, and the control point after. Each ends with a `char` for the type of the node. 5 ends the path.
- **Names** end with a zero byte. **Characters** are Unicode numbers.

## Open questions and notes

- An earlier version, 1.05, was reviewed in [early 1994](https://timexsinclair.com/article/linedesign-v1-05/index.html). Its format wasn't found.
- What the numbers for screen type, node type, justification and colours mean isn't explained.

## Sources

- Name of the maker: [PROWESS: QL windowing meets the future](https://timexsinclair.com/article/prowess-ql-windowing-meets-the-future/index.html)
- Date: [Sinclair QL World, February 1994](https://archive.org/details/Sinclair_Ql_World_1994_02.pdf): version 2 is out, and the first version came in 1993
- [QReview volume 1, issue 3](https://archive.org/download/qreview/qreview_v1i3.pdf): version 2, "less than a year after the initial release of version 1"
- [ld.zip on the Sinclair QL pages](https://www.sinclairql.net/djw/docs/formats/ld.zip)
- [QReview volume 2, issue 3](https://archive.org/download/qreview/qreview_v2i3.pdf), March 1995, where a dealer offers LINEdesign 2
