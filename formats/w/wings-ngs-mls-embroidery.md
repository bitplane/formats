---
id: wings-ngs-mls-embroidery
name: "Wings NGS and MLS embroidery"
also_known_as: ["NGS", "MLS", "Wings XP design", "Wings 2000 design"]
kinds: ["vector"]
extensions: ["ngs", "mls"]
mime_types: []
platforms: ["Windows"]
developers: ["Wings Systems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Wings NGS and MLS embroidery

Working files of the embroidery programs by Wings Systems. MLS belongs to Wings 2000 and NGS to its successor, Wings' eXPerience (Wings XP). They keep more than the stitches, so that a design can still be changed.

No published layout was found. **The layout below is our own reading** of ten files that one program, Wings My Editor, wrote. Both formats hold the same packed design record, NGS in an OLE2 container and MLS in a plain file.

## How to recognise it

- **NGS** is an OLE2 container (first bytes `D0 CF 11 E0 A1 B1 1A E1`) with four streams: `design.vvt`, `index.tmp`, `stats.dat` and `iconv2.rle`.
- **MLS** starts with `01`. The next two bytes, low byte first, are the length *n* of the packed picture. At place 67 + *n* stands `0B CF 00`, and 209 bytes further on `15`.

This was seen in files from My Editor. The ending `.mls` is shared with Milestones schedules, NetWare licences and others.

## Versions and variants

- **MLS:** Wings 2000. A Spanish table says that Wings XP reads it too; an article gives it to Wings XP and Wings' modular.
- **NGS:** Wings XP and later programs.

In files from My Editor, both hold the same records in the same order. NGS gives version hex `52` and has more fields and full colour names; MLS gives `12`, with room for 14 colours.

## What opens it

| Program | What it does |
|---|---|
| Wings' eXPerience, Wings' modular | read and write NGS |
| [my editor](https://www.drawstitch.com/index.php/Downloads/my_editor) (free) | opens and edits NGS; test files show that it writes MLS and NGS |
| [DRAWings PRO XII](https://www.drawstitch.com/Products/DRAWingsXII/FAQ/) | writes NGS |

The lines on the programs come from documentation and format lists, and were not tried. Files that My Editor wrote were opened for the layout below.

## Documentation

- [Table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish)
- [Embroideres: working formats](https://forum.embroideres.com/articles.html/articles/the-difference-between-the-editable-and-working-embroidery-formats-r107): names MLS

Two searches found no layout and no open reader.

The packing has an open description in code: [blast](https://github.com/madler/zlib/blob/51b7f2abdade71cd9bb0e7a373ef2610ec6f9daf/contrib/blast/blast.c), part of zlib.

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): five designs, each as `.ngs` and `.mls`, written by my editor. The same designs are there in many open formats, which helped to work out the layout below.

## Original software

- [my editor](https://www.drawstitch.com/Downloads/my_editor/): free, from the makers. The [form](https://wingsxp.com/index.php/my_editor/Registration) asks for a name, a country and an email address; the link comes by email. It is an editor for stitches: the makers' list of features names no tool for drawing filled shapes

## Related formats

- [Tajima DST](../t/tajima-dst-embroidery.md): the stitches alone; also in the sample set
- [SEF](../s/sef-embroidery.md): stitches with colours and a picture, packed in the same runs

## Technical specification

This is our own reading, for files as Wings My Editor writes them. Numbers have the low byte first. "Short" is a signed 16-bit number, "word" an unsigned one, "long" an unsigned 32-bit one. Bytes such as `65 00` are in hex, all other numbers are decimal. "z8" stands for 8 zero bytes.

### NGS: the four streams

| Stream | Content |
|---|---|
| `design.vvt` | the design, packed |
| `index.tmp` | long: number of objects. Then a long for each object: the place in the unpacked design just after the object's mark `65 00` |
| `stats.dat` | word: length of the rest, 1540. Then the counts, with 240 zeros in front |
| `iconv2.rle` | the picture: word, length of the packed pixels; word, number of colours, 101; the colours (blue, green, red, 0); the packed pixels; one more byte, not explained |

### MLS: the three parts

| Mark | Content |
|---|---|
| `01` | the picture: word, length of the packed pixels; 16 colours (blue, green, red, 0); the packed pixels |
| `0B` | word: 207, one more than the bytes that follow in this part. Then the counts, 206 bytes with 120 zeros in front |
| `15` | the design, packed, up to the end of the file |

### Counts

| Length | Content |
|---|---|
| 240 or 120 | zeros; perhaps empty texts |
| 4 shorts | left, bottom, right and top of the design in 0.1 mm; up is positive |
| long | number of points, plus one for each object |
| word | number of colour blocks |
| word | number of objects that go on in the same colour, after a cut |
| 4 | zeros |
| word | 2 in NGS, 1 in MLS |
| | zeros to the end |

### Picture

It is 160 × 120 pixels, bottom row first. NGS has a byte for each pixel. MLS has two pixels in a byte, the first in the high four bits. The number is that of a colour in the list; 0 is the background. The runs are those of [SEF](../s/sef-embroidery.md): a byte from 1 to 127 tells how many plain bytes follow, and from 128 up the next byte is repeated, 256 less that byte times.

The colours are those of the design's own list, with hex `F9E956` (red, green, blue) added at the end.

### Packing

A packed design starts with three longs: the unpacked size, the packed size and a checksum. The rest is PKWARE's "implode" method (Data Compression Library), and starts with `00 06`: plain bytes and a window of 4 KB. [blast](https://github.com/madler/zlib/blob/51b7f2abdade71cd9bb0e7a373ef2610ec6f9daf/contrib/blast/blast.c), which comes with zlib, unpacks this method.

The checksum is the usual CRC-32 of the unpacked bytes, but without the last step, in which all bits are turned over.

### The unpacked design

The parts follow each other without gaps. NGS has `52 00` as its version, MLS `12 00`. **MLS repeats the `12 00`** in most records; in the tables, "v" is `12 00` in MLS and nothing in NGS.

| Part | Content |
|---|---|
| Start | `70 00`, the version (`52 00` or `12 00`), z2 |
| Last point | two 64-bit floats, *x* and *y*, in 0.1 mm; z4 |
| Colours | NGS: 100 times red, green, blue, 0, a word with the length of the name in characters, the name in UTF-16 (2 bytes a character). MLS: 15 times red, green, blue, 0 and 21 bytes for the name |
| Objects | long: how many; then the objects |
| Line styles | long: how many, 4; then the styles |
| Patterns | long: how many, 12; then the patterns |
| Fixed | NGS: z52 `FF FF FF FF 01 00 00 00`. MLS: z24 `00 00 00 00 00 00 F0 3F 01 00 00 00` z52 |
| Settings | word: length, 540; long: how many, 67; then the settings; z2 |
| Fabric, NGS only | `02 00 00 00`, z200; word: length of a file path, the path in UTF-16; `C2 00 00 00 30 00`; 13 settings; z140; `28 00 00 00` |
| Objects again | long: how many; z4 |
| Size | 4 shorts: left, bottom, right, top, in 0.1 mm |
| Fixed | `00 00 80 00 01 00 00 00`, twice the 32-bit float 1.0, z4 |
| Order | for each object z4 and a word: 0, 1, 2 and so on |
| End | NGS: `00 00 0A 00 00 00 0A 00 00 00`, z6. MLS: 32,758 bytes of left-over memory |

**Colours:** entry 0 is Black and isn't used by an object. The colours of the design come next, one entry for each block, in sewing order, and standard colours fill the rest. In MLS a name is UTF-16, has at most 10 characters and ends with a 0; the bytes after that are left-overs.

MLS has room for 14 blocks. In the one file with 16, the objects of block 15 have number 1 again and those of block 16 number 2, so their true colours are lost. The picture has number 15 for block 15, and nothing for block 16.

**One object:**

| Content | Meaning |
|---|---|
| `71 00` v | mark |
| 2 shorts | first point, *x* and *y*, in 0.1 mm; up is positive |
| 4 shorts | left, bottom, right, top, counted from the first point |
| `00 00 80 00 01 00 00 00`, twice the 32-bit float 1.0, `01 00` | fixed |
| `65 00` v | mark of the stitches |
| `02 00 00 00` | fixed |
| word | 1: starts a colour block; 5: goes on in the same colour, after a cut |
| NGS: z2 | fixed |
| word | number of the colour in the list |
| NGS: `03 00` z10 `01 00 61 5D`, seven times `FF`, z40 `40` z4 `03 00` z10 `01 00` z2, eight times `FF`, z38 | fixed |
| MLS: `03 00` z10 `01 00 00 40 00 00 03 00` z10 `01 00` | fixed |
| long | length of the steps in bytes |
| pairs of shorts | the steps, *x* and *y*, **in 0.05 mm**, each from the point before. The first is 0, 0. The last is 1, 1, and only marks the end |
| 4 shorts | the same box again |
| long | a number, see below |
| 2 shorts | last point, counted from the first |
| z8 | fixed |

**One line style:**

| Content | Meaning |
|---|---|
| NGS `A1 00`, MLS `9C 00`; v; z32 | mark |
| `01 00 00 00 9A 00` v z32 | fixed |
| long | number of lines |
| for each line: `98 00`; MLS: v z32; `01 00 01 00` z4; four 64-bit floats; z24 | from *x*, *y* to *x*, *y* |
| 4 bytes; MLS: z2 | red, green, blue, 0 |
| word and text | the name: UTF-16 in NGS, one byte a character in MLS |
| z2; NGS: `FF FF FF FF 01 00 00 00` z4 `02 00 00 00 00 00 00 3F 9A 99 99 3E` | fixed |

The four are Double, Triple, Chain and Applique.

**One pattern:** a word with the length of the name, the name (as in the styles), in NGS `0A 00`, twice a word with the number of rows, z2, then the rows: a 64-bit float from 0 to 1 and a word that counts from 0. They are named /2 to /5, "/2 dbl" to "/5 dbl", Line, ZigZag, Fish and Weave, and look like the shifts from row to row in a fill.

**One setting:** word, number of the setting; word, 1 for a 32-bit float or 2 for a 32-bit whole number; the value.

### How sure this is

The reader was finished on three designs (six files). Then the other two designs were fetched and read for the first time.

| Files | Result |
|---|---|
| random1, random2, scene, in both formats | worked out on these |
| random3 in both formats, spiralbox in NGS | read as they were, with no change |
| spiralbox in MLS | **refused at first**: that colours start again at 1 after 14 blocks was learnt from this file |

**Proven on all ten files**, against the DST, EXP and [SEF](../s/sef-embroidery.md) files that the same program wrote for the same designs:

- All 298 points of the five designs are there, in both formats: the largest difference is 0.0 mm. Changes of colour come after the same stitches.
- The colours are those of the SEF, in order; in MLS, the first 14.
- The sizes, counts, lengths and checksums are right, and each file was read to the last byte.
- The points lie on pixels of their colour in the picture, or at most 3 pixels off. One point in one NGS file doesn't, nor do the 9 points in MLS whose colour was lost.

**Seen, but not explained:**

- The number behind the steps. Cut each step into pieces that are at most 4 mm long in *x* and in *y*, and count the pieces. The number is that count plus 4 in all 46 later objects. For the first object it is plus 5 in four designs and plus 3 in the fifth.
- The settings, the patterns and the line styles are the same in all files. What the numbers of the settings mean isn't known.
- The byte after the picture in NGS: 0 in four files, hex `58` in one.
- Between 3,789 and 5,659 fixed bytes in an NGS file and 2,046 to 2,860 in an MLS file, most of them zeros.

**Guesses:** that the number counts the stitches a machine makes, with some to fasten the thread; that the last list is the sewing order; that the zeros before the counts are empty texts.

**Not in these files:** outlines and fills. All five designs were built from plain stitches, so each object holds stitches only. How a shape with a fill is stored is open.

## Open questions and notes

- **MLS files can hold private data.** My Editor ends the design with 32,758 bytes that it doesn't clear, so they hold whatever was in the computer's memory. In three of the five files they have mixed content; in one they are all zeros, and in one only two values occur. They are packed, so they don't show in the file as it is. Think of that before you share an `.mls`, and leave those bytes alone when you read one.
- The layout is proven for files of My Editor only. Files from Wings 2000, Wings' eXPerience or DRAWings would show which fixed bytes can change.
- A design with outlines, fills or lettering is needed to learn how those are stored.

## Sources

- Date: not found
- The ten sample files, for the layout
- [blast](https://github.com/madler/zlib/blob/51b7f2abdade71cd9bb0e7a373ef2610ec6f9daf/contrib/blast/blast.c), for the packing
- [Table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
- [my editor](https://www.drawstitch.com/index.php/Downloads/my_editor)
- [DRAWings PRO XII: questions](https://www.drawstitch.com/Products/DRAWingsXII/FAQ/)
- [Embroideres: working formats](https://forum.embroideres.com/articles.html/articles/the-difference-between-the-editable-and-working-embroidery-formats-r107)
- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
