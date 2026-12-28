---
id: keycad-deluxe
name: "KeyCAD Deluxe"
also_known_as: ["KCW"]
kinds: ["vector", "3D model or scene"]
extensions: ["kcw", "mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["The Learning Company"]
first_released: "<=1998"
date_basis: "sourced limit: the year of KeyCAD Deluxe 3.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["keyCAD3DModel"]
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# KeyCAD Deluxe

Files of KeyCAD Deluxe for Windows, version 3 of the KeyCAD program. It came from The Learning Company, which had been SoftKey. One extension is for flat drawings and symbols and another for models in 3D.

## How to recognise it

| Extension | Beginning | What it is |
|---|---|---|
| `.kcw` | a Microsoft compound file, `D0 CF 11 E0 A1 B1 1A E1` | drawing or symbol |
| `.mdl` | `Computer Easy 3D Design Plus` | model in 3D |
| `default.fnt` | the same | letters for the 3D program |

In a drawing, TrID finds the text `DOUBLELINE PROPERTIES`.

## Versions and variants

Only version 3 of the drawings was found. The models have an older and a newer layout, and both begin the same way.

## What opens it

| Program | What it does |
|---|---|
| KeyCAD Deluxe 3D | the original program; dexvert uses it to open the models |

This comes from the tool's own source, documentation or format list. The program wasn't run.

## Documentation

- [ArchiveTeam wiki: KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD)

## Samples

- [dexvert samples: keyCAD3DModel](https://sembiance.com/fileFormatSamples/poly/keyCAD3DModel/), the models only
- 500 or more models on [DiscMaster](https://discmaster.textfiles.com/search?format=keyCAD3DModel), 148 of them different

## Original software

- [KeyCAD 3.0 for Windows at WinWorld](https://winworldpc.com/product/keycad/30-for-windows)
- [KeyCAD Deluxe 3.0](https://archive.org/details/KEYCADD3), The Learning Company, 1998, a CD for Windows 3.1 and 95

## Related formats

- [KeyCAD drawing](../k/keycad-drawing.md): the versions before
- [KeyCAD Complete](../k/keycad-complete.md)

## Technical specification

Of the drawings, `.kcw`, nothing is known.

This describes the models. No description was found. It was worked out from 84 different files: all of them read to the last byte, and pictures of 39 look right.

Numbers have the low byte first. The first 16,697 bytes have the same size in all files. They hold the view and settings, a table of 256 colours, and much that was only left over in memory, such as texts from other programs. Nobody needs them to draw the model.

The layout is the newer one if anything from 16641 to 16696 isn't zero.

| | Older | Newer |
|---|---|---|
| materials | none | from 16641, 138 bytes each |
| objects start at | 16697 | 23853 |

Objects follow one another until a byte 0, which is the last in the file:

| First byte | Object | Rest |
|---|---|---|
| 1 | line through points | number of the object, u16; colour, u16; number of points, u8; points |
| 2 | flat face, closed | the same |
| 3 | start of a group | number, u16; a zero. In the newer layout 75 more bytes: 0, 1 or 2, then a byte like a colour, then three points and a zero |
| 4 | end of a group | nothing |
| 5 | curve with three or four points | as for a line |
| 6 | text | number, u16; colour, u16; three points; length, u16; a zero; the letters with a zero at the end |

A point is x, y and z as f64. Groups can be inside others, up to five deep in the samples. The three points of a text are its place, the direction of the line, and its height, so a text can lie in any plane.

A material begins with a name of up to 21 letters. After it come f32 numbers, probably for how it shines, and in some a path to a picture in BMP. The byte at 137 is probably the kind. How a face names its material isn't known; it may be the 0, 1 or 2 in the group.

`default.fnt` is a model too. The high byte of the colour is the letter that the line belongs to.

## Open questions and notes

- The kind of curve in record 5. It is only in `default.fnt`, 9 times
- What the colour numbers mean. Most are 47, 95, 143, 191, 223 or 224

In a [blog post of 2007](http://techrx.blogspot.com/2007/04/keycad-mystery.html), a reader says that `.kcw` belongs to KCDw, a program for making cabinets. That may be a second format with this extension.

## Sources

- <https://fileformats.archiveteam.org/wiki/KeyCAD>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `KeyCAD Deluxe for Windows drawing (v3.x)` (2,790 files), `symbol` (2,719 files), `KeyCAD Deluxe 3D Model` (135 files)
- Date: no source
