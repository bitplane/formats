---
id: dancad3d-drawing
name: "DANCAD3D drawing"
also_known_as: []
kinds: ["vector", "3D model or scene"]
extensions: ["2d", "3d", "3de", "asc"]
mime_types: []
platforms: ["DOS"]
developers: ["Daniel H. Hudgins"]
first_released: ""
date_basis: "no source; the samples say copyright 1987 and 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# DANCAD3D drawing

Drawings from DANCAD3D, a 3D wireframe drawing program for DOS that could also run cutting machines through DANCAM. Everything is saved as straight lines, also circles and letters.

## How to recognise it

- `.asc`: text, with the word `ENTER` on the first line
- `.2d`: no mark. The first 6 bytes are a number, and the file has 6 bytes and 30 more for each line of that number

## Versions and variants

The manual names three kinds of file: ASCII, 2D-Real and 3D-Quick. `.3de` is a set of 3D-Quick files, one for each element, and `.3d` a single one. No 3D-Quick file was found.

## What opens it

DANCAD3D, DANCAM and DANPLOT. No open reader was found.

## Documentation

- `DANCAD3D.DOC`, page 58, describes the text file, and page 23 what each kind is for

## Samples

- `DEMO1A.ASC` and others, `DEMO3A.2D`, `DEMO3B.2D` and `HOOKUP1.2D` in the DANCAD3D archives on DiscMaster, such as [ShareWare Heaven](https://discmaster.textfiles.com/browse/4558/), `dancad_3.zip` and `dancad_5.zip`

## Original software

- DANCAD3D, shareware, in the same archives

## Related formats

- The program could write DXF

## Technical specification

The text file is from the manual. The 2D file was worked out from three samples, which fit to the last byte: 7,592 lines in all. All three were drawn and look right, and so were three text files. The program was not run or taken apart.

### Text, `.asc`

After `ENTER`, each line of text is one line of the drawing, with ten numbers: x, y and z of the start, x, y and z of the end, colour, width, and two that are normally 0. Ten zeros end the drawing. Anything after that isn't part of it.

This is also the `ENTER` command of the program's macros.

### 2D-Real, `.2d`

Numbers are 6-byte reals of Turbo Pascal: the exponent plus 129 in the first byte, or 0 for the number 0, then 5 bytes with the low byte first, with the sign in the top bit.

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | number of lines, as such a real |
| 6 | 24 for each line | x and y of the start, x and y of the end |
| after them | 6 for each line | attributes: colour 1, width 1, 0, 0 and two bytes that are the same in the whole file |

Y goes down, unlike in the text file. The file is a picture of the drawing as it was seen on the screen, with depth and perspective already worked out.

## Open questions and notes

- 3D-Quick files. The manual says that other programs can't use them
- The last two bytes of the attributes in a 2D file

## Sources

- `DANCAD3D.DOC` in the archives above
- 2D-Real: worked out for this page from the samples, December 2026
