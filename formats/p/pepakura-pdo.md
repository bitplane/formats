---
id: pepakura-pdo
name: "Pepakura Designer paper model"
also_known_as: ["PDO", "Pepakura document"]
kinds: ["3D model or scene", "vector"]
extensions: ["pdo"]
mime_types: []
platforms: ["Windows"]
developers: ["Tama Software"]
first_released: "<=2013"
date_basis: "sourced limit: first release of pdo-tools, 19 May 2013"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Pepakura Designer paper model

Pepakura Designer by Tama Software turns a 3D model into a flat pattern to print, cut out and glue together. A `.pdo` file holds both: the 3D model with its colours and textures, and the unfolded pieces on their pages with fold lines, flaps, texts and pictures.

## How to recognise it

- Files of Pepakura Designer 2 and later start with the text `version 3` and a line feed (hex `0A`).
- Files of Pepakura Designer 1 are text and start with `# Pepakura Designer Work Info ver 2`.

## Versions and variants

| File | Program | Form |
|---|---|---|
| `version 2` | 1.x | lines of text, with raw pixels of textures in between |
| `version 3`, inner number 4 | 2.x | binary |
| `version 3`, inner number 5 | 3.x | binary; adds names of pieces, author and comment |
| `version 3`, inner number 6 | 4.x and 5.x | binary |

## What opens it

| Program | What it does |
|---|---|
| [Papercraft](https://github.com/rodrigorc/papercraft) | open source; imports the binary files into its own format |
| [pdo-tools](https://github.com/dpethes/pdo-tools) | open source; saves the pattern of binary files as SVG or PDF and the model as OBJ |
| [pdo-tools-v2](https://github.com/dpethes/pdo-tools-v2) | open source; the same for the text files of version 1.x, without PDF |
| [Pepakura Designer](https://pepakura.tamasoft.co.jp/pepakura_designer/) | the maker's program, for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pdo_spec_draft.txt](https://github.com/dpethes/pdo-tools/blob/a890ea0c48e45cd27059cd7c0971bea86c848cf2/doc/pdo_spec_draft.txt), description of the binary format by the author of pdo-tools, found out from files
- [pdo_format.pas](https://github.com/dpethes/pdo-tools/blob/a890ea0c48e45cd27059cd7c0971bea86c848cf2/pdo/pdo_format.pas), his reader
- [pdo_v2_description.txt](https://github.com/dpethes/pdo-tools-v2/blob/d126869b5053ce31d594822bab7e5106e31bf5de/doc/pdo_v2_description.txt), his description of the text format
- [data.rs](https://github.com/rodrigorc/papercraft/blob/c804c938646896d500834cdbb8d4423c89900b11/src/paper/model/formats/pepakura/data.rs), the reader of Papercraft, written after the first description

## Samples

None recorded yet.

## Original software

- Pepakura Designer and Pepakura Viewer, Windows

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): pdo-tools saves the 3D model in this format.

## Technical specification

### Binary format

Numbers are stored with the low byte first. Counts, indexes and whole numbers have 4 bytes unless another size is given, floating point numbers 8 bytes ("double") or 4 ("single"). A flag has one byte.

A string is a length in bytes (4) and the characters, mostly with a zero at the end that is counted in the length. The characters have one byte or two, depending on a field in the header. From inner number 5 on each character has a fixed number added to it, modulo 256; the number stands in the header.

A box is four doubles: left, top, width, height.

#### Header

| Size | Meaning |
|---|---|
| 10 | `version 3` and a line feed |
| 4 | inner number, 4, 5 or 6 |
| 4 | not 0: characters have 2 bytes |
| 4 | unknown |
| string | from 5 on: name of the program, for example `Pepakura Designer 3`; not shifted |
| 4 | from 5 on: the number that was added to the characters of all later strings |
| string | locale, such as `ja-JP` |
| string | code page, such as `us-ascii`; not reliable |
| 4 | whether textures may be changed in locked files: 0 the file isn't locked, 1 no, 2 yes |
| 1 + 1 | only 6: show author and comment at the start; file has a password |
| string | check value belonging to the lock |
| 4 + n × 8 | only 6: a count and that many doubles of unknown meaning |
| 1 + 1 | only 5: the same two flags as above |
| 8 | largest measure of the model |
| 3 × 8 | origin of the model |

#### Objects

First the number of objects. Each has a name (string), a flag "visible", and three lists, each with its count in front:

- corners in space: x, y, z as doubles
- faces, see below
- edges, 22 bytes each: two faces (the second is -1 at a border), two corners, a 2 byte flag that is not 0 if the faces are connected, and 4 bytes of unclear meaning

| Size | Field of a face |
|---|---|
| 4 | material, -1 for none |
| 4 | piece of the pattern |
| 4 × 8 | four numbers for turning the face flat. Papercraft takes the first three as the direction the face looks to. |
| 4 | number of corners, mostly 3 or 4 |
| | for each corner 85 bytes: index of the corner in space (4); x and y in the pattern, u and v in the texture (doubles); flag "has a flap" (1); height of the flap in mm and its left and right angle in radians (doubles); 6 × 4 bytes for the colours of flap and fold lines |

#### Materials

First the number of materials. Each has a name (string), 20 singles (five colours of four numbers; four for the 3D view as red, green, blue, alpha, the last for the pattern as alpha, red, green, blue) and a flag. If the flag is 1, a texture follows: width, height, size of the data, and the data as a zlib stream (RFC 1950) of 3 bytes per pixel, red, green, blue. The bottom row of the picture comes first.

#### Pattern

A flag says whether there is one. If so:

| Size | Meaning |
|---|---|
| 8 | scale |
| 1 | a flag or a filler |
| 32 | box around all pieces |
| | number of pieces, and the pieces |
| | number of texts, and the texts: box, line spacing in mm (double), colour (4), size of the font (4), name of the font (string), number of lines, and a string for each line |
| | number of pictures over the pieces, and the pictures: a box and a texture as above |
| | number of pictures under the pieces, in the same form |

A piece has the number of its object (4), a box, from inner number 5 on a name (string), the number of lines and the lines. A line is a flag "hidden" (1), its kind (4), a byte that is always 1, a face and a corner (4 each), and a flag; if this is 1, a second face and corner follow. The kinds are 0 cut, 1 mountain fold, 2 valley fold, 3 and more invisible.

Measures in the pattern are in millimetres.

#### Settings

Only in files with inner number 6 that have pieces, a list of unknown meaning comes first: a count, and for each entry a count and that many 4 byte numbers. Then:

| Size | Meaning |
|---|---|
| 4 × 1 | show flaps; show numbers of edges; put them inside; show material |
| 1 + 4 | hide folds that are almost flat; the angle for that in degrees |
| 1 | white line under dotted lines |
| 4 × 4 | styles of mountain folds, valley folds (0 solid, 1 none, 2 dotted) and cuts (0 solid, 1 none); size of the edge numbers |
| 4 | paper: 0 A4, 1 A3, 2 A2, 3 A1, 4 B5, 5 B4, 6 B3, 7 B2, 8 B1, 9 letter, 10 legal, 11 own size |
| 2 × 8 | only for 11: width and height |
| 4 | 0 upright, 1 landscape |
| 4 + 4 | margins at the sides and at top and bottom |
| 12 × 8 | patterns of the mountain and valley fold lines, three pairs of line and gap for each |
| 1 | room around the outlines |
| 8 | scale |
| 2 strings | from 5 on: author, comment |
| 4 | 9999, the end of the file |

### Text format

Every line ends with a line feed. After the comment line come an empty comment `#`, an empty line, `version 2`, `min_version 2`, an empty line and `model` with six numbers. Then follow, each with a keyword and a count, the same parts as above:

- `solids`: for each `solid` a name, a flag "visible", `vertices` with one corner per line, `faces` and `edges`. A line of a face has the material, the piece, four numbers, the number of corners, and for each corner its index, x, y, u, v, two flags (flap, draw the line) and the height of the flap.
- `defaultmaterial`, `materials`: for each a line `material`, its name, and a line with twenty numbers for five colours and two more, the last of which says that a texture follows. The texture is an empty line, a line with width and height, and then the pixels as raw bytes, 3 for each, not compressed.
- `parts`: object, offset, width and height
- `text`: font, text, size, place and colour
- `info` to `/info`: settings, one per line, with names such as `dMag2d` (scale of the pattern) or `iPageType`

The last line is `end 2`.

## Open questions and notes

- The two descriptions were made from files, not from the maker's papers, and their author calls much of it guesswork. Papercraft follows his description, so it is not an independent witness.
- In files with inner number 6 his text gives the two flags in the header the other way round (password first). His own reader and Papercraft both read "show author and comment" first; the table follows them. The same goes for the list before the settings, which both readers expect only if there are pieces.
- It isn't certain that bytes of textures in the text format are in the order red, green, blue.

## Sources

- Date: [change log of pdo-tools](https://github.com/dpethes/pdo-tools/blob/a890ea0c48e45cd27059cd7c0971bea86c848cf2/doc/chlog.md)
- [pdo_spec_draft.txt](https://github.com/dpethes/pdo-tools/blob/a890ea0c48e45cd27059cd7c0971bea86c848cf2/doc/pdo_spec_draft.txt)
- [pdo_format.pas](https://github.com/dpethes/pdo-tools/blob/a890ea0c48e45cd27059cd7c0971bea86c848cf2/pdo/pdo_format.pas)
- [pdo_v2_description.txt](https://github.com/dpethes/pdo-tools-v2/blob/d126869b5053ce31d594822bab7e5106e31bf5de/doc/pdo_v2_description.txt)
- [data.rs](https://github.com/rodrigorc/papercraft/blob/c804c938646896d500834cdbb8d4423c89900b11/src/paper/model/formats/pepakura/data.rs)
