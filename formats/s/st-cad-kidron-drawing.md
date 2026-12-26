---
id: st-cad-kidron-drawing
name: "ST CAD drawing (Kidron)"
also_known_as: []
kinds: ["vector"]
extensions: ["cad"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Yaron Kidron"]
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
needs: ["date"]
---

# ST CAD drawing (Kidron)

**This is not the format of [ST-CAD](st-cad-drawing.md)**, a German program for the same computer with `.dvg` files. ST CAD by Yaron Kidron is a tiny drawing program for the Atari ST, and its files are plain text.

## How to recognise it

There is no signature. A file is this format if:

- every line ends with CR LF, and the number of lines is a multiple of 6
- line 1 of each six is one of the letters `L K F C O A P X` or a single zero byte
- lines 2, 3, 5 and 6 are whole numbers, and line 4 has at most 10 characters

Many other programs use `.cad`.

## Versions and variants

Only version 1.2 was seen.

## What opens it

| Program | What it does |
|---|---|
| ST CAD (Atari ST, closed) | the original program. It shows circles, ovals and arcs from a file in the wrong size, see below |

No open reader was found.

## Documentation

The manual that comes with the program doesn't describe the files.

## Samples

None found. The program comes without drawings.

## Original software

- ST CAD 1.2, shareware, `st_cad.prg` and `st_cad.doc` in the folder [`serie_xe/xe_157`](https://discmaster.textfiles.com/browse/10760/Atari%20Forever%201/Atari%20Forever%201.iso/serie_xe/xe_157) of the CD Atari Forever 1

## Related formats

None.

## Technical specification

Checked on nine drawings with known contents, and on files written by hand to see what the program takes.

### Records

A file is nothing but records of six lines:

| Line | Content |
|---|---|
| 1 | kind |
| 2, 3 | x1, y1 |
| 4 | text, empty for all kinds but `X` |
| 5, 6 | x2, y2 |

| Kind | Object | x1, y1 | x2, y2 |
|---|---|---|---|
| `L` | line | one end | the other end |
| `K` | line that goes on from the one before | where it ends | where it starts |
| `F` | rectangle | a corner | the opposite corner |
| `C` | circle | centre | x2 is the radius, y2 means nothing |
| `O` | ellipse | centre | radius across, radius up |
| `A` | arc | centre | radius across, radius up |
| `P` | point | place | leftovers |
| `X` | text | left end of the base line | leftovers |
| zero byte | empty record | 0 | 0 |

Records are in drawing order. Empty ones can be anywhere and are skipped.

Texts are in the character set of the Atari ST.

### Units

Numbers are dots of the screen, with 0, 0 at the top left and y down. No unit is stored, and neither is the screen: 640 by 400, or 640 by 200 with dots about twice as high as wide. A y above 199 can only come from the first.

### Radius

**x2 and y2 of a circle, ellipse or arc are radii.** The program draws them so and saves them so, but after opening a file it takes them for a point. A circle at x 400 with radius 30 comes back with radius 370. Take the radii.

A file written by hand to look right in the program would need the other reading, and nothing in it would tell.

### Arcs without angles

The angles of an arc aren't stored. The program draws every arc of a file with the angles set at that moment, which are 0 to 180 degrees after a start: the upper half of the ellipse. An arc drawn from 30 to 210 degrees comes back that way too.

### The last record

The program always writes one record more than there are objects. Leave it out:

- normally it's empty
- after Undo it's the object that was taken back. The program shows it, also after opening the file

If such a file is opened and saved again, the object has become a real one, with a new empty record behind it. The result is the same, byte for byte, as if it had never been taken back.

### What isn't there

Line styles, fill patterns, styles of text and freehand lines are not saved. Two drawings with different styles give the same file.

### Limits

The program can load and save 800 records. When there are more it stops with an error, and leaves a file that ends in the middle of a record. Read the whole records of such a file.

## Open questions and notes

- When the program was made

## Sources

- <https://discmaster.textfiles.com/browse/10760>
- Experiments with the program
