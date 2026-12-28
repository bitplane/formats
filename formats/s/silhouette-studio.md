---
id: silhouette-studio
name: "Silhouette Studio document"
also_known_as: ["STUDIO3"]
kinds: ["vector"]
extensions: ["studio", "studio3"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Silhouette America"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Silhouette Studio document

The document format of Silhouette Studio, the program for the cutting machines of Silhouette America. It holds a page with outlines that the machine cuts or draws, together with fills, pictures and texts, whose letters are kept as outlines too.

## How to recognise it

`.studio3` begins with the text `silhouette05;` and three zero bytes. `.studio` begins with `silhouette04;`.

## Versions and variants

| Ending | Start | Form |
|---|---|---|
| `.studio` | `silhouette04;` | the document record follows at once |
| `.studio3` | `silhouette05;` | a table of sections; the document record is in the first one |

Documents that came from the Silhouette shop can be protected. The readers refuse those, and this page doesn't deal with them.

## What opens it

| Program | What it does |
|---|---|
| [studio3svg](https://github.com/zaydmulani09/studio3svg/blob/e8c3a58c3f9ddce0291cc04c2087c658acc748f5/src/studio3.js) (JavaScript) | turns documents into SVG |
| [craft-libs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/silhouette-studio/src/lib.rs) (Rust, partly AI-written) | reads both forms and writes them, for the program StencilCraft |
| [Cutline](https://github.com/joaogmcorrea/cutline/blob/a7d15ac639cefb0e3d47008b888725f4900c8413/CutlineKit/Sources/CutlineKit/Studio3.swift) (Swift) | reads and changes `.studio3` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The format, from studio3svg](https://github.com/zaydmulani09/studio3svg/blob/e8c3a58c3f9ddce0291cc04c2087c658acc748f5/SPEC.md): compared with 231 files.
- [The format, from StencilCraft](https://github.com/storytold/stencilcraft/blob/11e40181ab2faeaa18e273d09d1e03c352664a2e/docs/formats/silhouette-studio.md): made from sample files, partly with AI help.
- [Cutline's reader](https://github.com/joaogmcorrea/cutline/blob/a7d15ac639cefb0e3d47008b888725f4900c8413/CutlineKit/Sources/CutlineKit/Studio3.swift) and [its writer](https://github.com/joaogmcorrea/cutline/blob/a7d15ac639cefb0e3d47008b888725f4900c8413/CutlineKit/Sources/CutlineKit/Studio3Writer.swift): a third, separate work.

## Samples

None recorded yet.

## Original software

- [Silhouette Studio 4.3.263](https://archive.org/details/silhouette-studio_v4.3.263), October 2019, for Windows

It was not opened for this page.

## Related formats

- [Brother FCM cutting data](../b/brother-fcm-cutting.md): cutting files of another maker.
- [StencilCraft project](../s/stencilcraft.md): a cutting program that reads these files.
- [LightBurn project](../l/lightburn-project.md): projects for laser cutters.
- [Sure Cuts A Lot project](../s/sure-cuts-a-lot.md): files of another program for cutters

## Technical specification

All numbers have the low byte first. Lengths are 4-byte floating point numbers in millimetres. The origin is at the upper left of the page, and y grows downwards.

**Head of `.studio3`.** The head takes 1,024 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `silhouette05;` and three zero bytes |
| 10h | 8 each | sizes of the sections; 14 are in use, the rest is 0 |
| 3E8h | 8 | version of the program: main version × 100,000,000 + minor version × 1,000,000 + build |
| 3F0h | 16 | two more versions |
| 400h | | the sections, one directly after the other |

| Section | Content |
|---|---|
| 0 | the document: `silhouette05;` once more, then the document record |
| 1 | pictures that are used as fills, as PNG or JPEG files |
| 2 | preview of the page as PNG, 512 × 512 in version 5, smaller in version 4 |
| 3 | 42,656 bytes FFh, sometimes empty; meaning not known |
| 4 | belongs to the finished commands for the machine; not worked out |
| 5, 6 | finished commands for the machine |
| 9 | settings for cutting as a table in text form |
| 10–13 | JSON in base64 |

**Records.** Most parts are records: the byte 1, then a 4-byte size that counts itself, then the content. Lists begin with the number of entries minus 1 (4 bytes), so −1 stands for an empty list.

**Page.** The page record is the second one inside the document record. It holds the name of the paper (4-byte length and text, empty in the files seen), a byte that says if there are marks for the machine, the distance of these marks from the edges of the page (left, top, right, bottom), two whole numbers, then the length, the thickness and the border of the marks, and the width and height of the page.

**Objects.** Every object has a kind (2 = outline, 5 = group, which has its own list of objects, 36 = mark for a layer; 1 = outline made with a tool), a style, a matrix of nine numbers (row by row), a centre, two half axes, a number that is 1 if the object isn't cut, and an outline in the place where it lies on the page. After that come its number (8 bytes), a small record and its name. Kinds 1 and 2 also have their outline as it was drawn, before the matrix. Each of its points is a record of its own with three more bytes at the end.

**Outline on the page.** The number of parts minus 1, then for every part:

| Size | Meaning |
|---|---|
| 4 | size, counting itself |
| 1 | 1 = closed, 0 = open |
| 4 | number of points minus 1 |
| | the points |

A point has x and y, the handle on the way in and the handle on the way out. A handle begins with a byte. If it is 1, two numbers follow with the distance from the point; if it is 0, nothing follows. Between two points runs a cubic curve if one of the two handles is there, otherwise a straight line. In a closed part, the last point is joined to the first.

**Colours and fills.** The colour of the line is four 4-byte floating point numbers: red, green, blue, alpha. The kind of the fill is 0 = none, 1 = plain colour (again four numbers) or 5 = a picture from section 1, with a name and three matrices. The second one leads from the pixels of the picture to the object.

**Pictures (section 1).** An empty section has 17 bytes. Otherwise a record begins it, followed by the number of pictures minus 1 (8 bytes). Every picture begins with its size (8 bytes, counting itself) and its name with an 8-byte length. The PNG or JPEG file comes later in it, with its length (8 bytes) directly in front.

**Text.** A text is kept with its letters, the name and size of the font, and the outline of every letter.

## Open questions and notes

- The readers differ about open parts. Cutline says that open parts are not marked and accepts only 1 there. The other two show 0 for an open part.
- An older note of StencilCraft had the colours in the order blue, green, red. It was corrected to red, green, blue. A comment in the reader of craft-libs still has the old order, but its code reads red first.
- In some files saved by version 4.0 the last section is a few bytes longer than the file.
- The commands for the machine in sections 5 and 6 are scrambled in a simple way. They repeat what the document already says.
- The older formats `.gsp` and `.gsd` of the same machines are on the page [Graphtec GSD and GSP](../g/graphtec-gsd.md).

## Sources

- Date: no source
- [The format, from studio3svg](https://github.com/zaydmulani09/studio3svg/blob/e8c3a58c3f9ddce0291cc04c2087c658acc748f5/SPEC.md)
- [The format, from StencilCraft](https://github.com/storytold/stencilcraft/blob/11e40181ab2faeaa18e273d09d1e03c352664a2e/docs/formats/silhouette-studio.md)
- [Cutline's reader](https://github.com/joaogmcorrea/cutline/blob/a7d15ac639cefb0e3d47008b888725f4900c8413/CutlineKit/Sources/CutlineKit/Studio3.swift)
- [its writer](https://github.com/joaogmcorrea/cutline/blob/a7d15ac639cefb0e3d47008b888725f4900c8413/CutlineKit/Sources/CutlineKit/Studio3Writer.swift)
