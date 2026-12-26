---
id: free-hero-mesh-class-pictures
name: "Free Hero Mesh class pictures (.xclass)"
also_known_as: ["Free Hero Mesh class resource file"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["xclass"]
mime_types: []
platforms: []
developers: ["zzo38"]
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
needs: ["date", "samples"]
---

# Free Hero Mesh class pictures (.xclass)

Pictures and sounds of a puzzle set for Free Hero Mesh, an open engine for turn-based puzzles on a grid that can also use converted puzzle sets of MESH:Hero. One file holds all pictures of the pieces. A picture can be stored in several sizes, or as a recipe that makes it out of other pictures.

## How to recognise it

There is no signature. The file is a Hamster archive: a name that ends in a zero byte, a length and the data, over and over. The names end in `.IMG`, `.DEP`, `.MUL` or `.WAV`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Free Hero Mesh](https://github.com/zzo38/freeheromesh) | the engine itself, with a picture editor (`picedit.c`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`fileformat.doc`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/fileformat.doc): the maker's own description
- [`picture.c`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/picture.c) and [`picedit.c`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/picedit.c): reader and writer
- [`colorpalette`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/colorpalette): the fixed colours
- [Just Solve: Free Hero Mesh class resource file](http://fileformats.archiveteam.org/wiki/Free_Hero_Mesh_class_resource_file)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

### Container

Each entry has its name, ended by a zero byte, 4 bytes for the length, and the data. The length has an unusual byte order: bits 16–23, 24–31, 0–7, 8–15. `PICEDIT.CFG` holds settings of the editor, `.WAV` entries are sounds.

### `.IMG`: a picture

1. One byte. The low half is the number of sizes in the entry (up to 15), the high half is the packing of the first one.
2. One byte for each size. Pictures are square, 1 to 255 pixels.
3. The packing of the second and later sizes, two in a byte: the second in the low half, the third in the high half, and so on.
4. The pictures one after another.

The maker's document puts step 3 before step 2, but the engine's reader and its editor both work as described here.

Pixels are 1 byte. Colour 0 is clear, the other 255 have fixed values that belong to the engine. The first pixel is at the top left.

Packing 15 means that the pixels are stored as they are. Packing 0 to 7 is a run code combined with a turn of the picture. After unpacking, exchange 5 and 6, then: bit 0 mirrors left and right, bit 1 turns it upside down, bit 2 exchanges rows and columns.

| Byte n | Meaning |
|---|---|
| 0–84 | the next byte is a colour, for n + 1 pixels |
| 85–169 | n − 84 pixels follow as they are |
| 170–254 | n − 169 pixels are copied from the row above; above the first row everything is 0 |

Long runs take two commands. When the command before was also a colour run with the same colour, the new one counts for (n + 1) × 85 pixels. The source does the same for a copy that directly follows a copy; the document does not mention that. Runs go on over the end of a row.

### `.DEP`: a picture made from another

The name of the base picture comes first. It ends at the first byte below 32, and that byte is already the first command:

| Command | Meaning |
|---|---|
| 0–7 | turn or mirror |
| 8, 9, 10 | replace colours, change each colour to the next, exchange pairs; a count and the colours follow |
| 11 | put another picture on top; its name follows |
| 12–15 | shift up, down, right, left; pairs of an amount and the size it was meant for, the top bit marks the last pair |
| 16 | change hue and brightness |

### `.MUL`: many pictures at once

Four bytes give the number of base names and of three lists of changes. The low 6 bits are the number, the top bit says that the list may also be left out. The base names follow, then the changes. Each change has a 2-byte head, low byte first: bits 0–10 the length of its commands, bits 11–13 the length of its name, bits 14–15 the sign between the parts of the name (none, `-`, `_` or `.`). The engine makes every combination.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`fileformat.doc`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/fileformat.doc)
- [`picture.c`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/picture.c)
- [`picedit.c`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/picedit.c)
- [`colorpalette`](https://github.com/zzo38/freeheromesh/blob/f7ba980b6891932c23d263d8f658ec2f99a685f1/colorpalette)
- [Just Solve: Free Hero Mesh class resource file](http://fileformats.archiveteam.org/wiki/Free_Hero_Mesh_class_resource_file)
