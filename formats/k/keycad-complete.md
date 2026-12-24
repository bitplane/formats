---
id: keycad-complete
name: "KeyCAD Complete"
also_known_as: []
kinds: ["vector"]
extensions: ["kcf", "lib"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["SoftKey"]
first_released: "1992"
date_basis: "sourced limit: samples from February 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["keyCADCompleteDrawing"]
opened_by: "nothing found"
status: researched
needs: ["versions"]
---

# KeyCAD Complete

The drawing file of KeyCAD Complete, a computer-aided design program for DOS and Windows. SoftKey sold the Windows version in 1994.

## How to recognise it

Files begin with `0F` and the text `KeyCad Drawing`, then `1A`. The first byte is the length of the text.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KeyCAD Complete 1.0 for Windows | 1994 | not found | [archive.org](https://archive.org/details/key-cad-complete-1) |

Other KeyCAD programs use other formats: KeyCAD 1 (`.key`) and KeyCAD Deluxe for Windows 3 (`.kcw`, an OLE file), according to [TrID](https://mark0.net/soft-trid-deflist.html).

## What opens it

No open reader was found. The layout is that of [DraftChoice](../d/draftchoice.md) after the first 16 bytes, so a reader for that format needs only a small change.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source. It has not been run.

## Documentation

- [`KEYCAD.HLP`](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp), the help text of the DOS program: the commands, not the file. It is packed: a byte with the high bit set stands for a space and the letter in the other seven bits

## Samples

- [dexvert samples: keyCADCompleteDrawing](https://sembiance.com/fileFormatSamples/image/keyCADCompleteDrawing/)
- 43 files on [DiscMaster](https://discmaster.textfiles.com/search?format=keyCADCompleteDrawing): 20 drawings and 23 symbol libraries, dated 1992 to 1995

## Original software

- [KeyCAD Complete for Windows 1.0](https://archive.org/details/key-cad-complete-1), SoftKey, 1994, one floppy disk. It writes the format.

## Related formats

- [KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD): the wiki's page on the wider family
- [KeyCAD drawing](../k/keycad-drawing.md): the first versions
- [KeyCAD Deluxe](../k/keycad-deluxe.md): version 3

## Technical specification

**The file is a [DraftChoice](../d/draftchoice.md) drawing with another start.** Worked out from files; the program was neither run nor taken apart.

| Bytes | Meaning |
|---|---|
| 16 | `0F`, `KeyCad Drawing`, `1A` |
| 2 | 0 |
| 2 | version, as in DraftChoice: 201 in five drawings, 157 in one |
| the rest | DraftChoice's records, from byte 20 |

The numbers, records, settings and objects are the ones on [DraftChoice's page](../d/draftchoice.md#technical-specification), including the wrong length of record 9 in version 157. Six drawings were read this way, and in each the last record ends on the last byte of the file. They and a few symbol libraries were then drawn with the objects 17, 19, 22 to 25, 30 and 33 and the symbols, and the pictures look right. Text, dimensions and the other objects were read past but not drawn.

### Object 39: polygon with short steps

DraftChoice's page doesn't have this one. It is in one drawing of version 157, 45 times. After the 14 common bytes:

| Size | Meaning |
|---|---|
| 6, 6 | reals x, y: the first corner |
| 2 | u16 0 |
| 2 | u16 number of steps |
| 6, 6 | reals: the scale of the steps across and up |
| 4 each | signed 16-bit steps across and up to the next corner. Multiply by the scale |

The steps lead back to the first corner, give or take rounding. All 45 fit the size of their record, and their corners meet the lines drawn around them. The fill is 0 in all of them, and how the program shows it is not known.

The [help](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp) names what a drawing can hold: layers, called pens, with a colour each; fill patterns; splines; dimensions; symbols kept in the drawing or in a library; and text in one of two fonts, which are files of their own. The program can also use DXF.

## Open questions and notes

- Who made the program is not known. The shared layout suggests that it comes from DraftChoice's maker, Trius, but nothing found says so.
- Whether the Windows version writes the same layout was not tested.

## Sources

- Date: a sample from 17 February 1992 on [DiscMaster](https://discmaster.textfiles.com/search?format=keyCADCompleteDrawing)
- [`KEYCAD.HLP`](https://discmaster.textfiles.com/view/17144/TestDrive%20Windows%201993%20Fall.iso/cad/keycad.hlp)
- [dexvert: `src/format/image/keyCADCompleteDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/keyCADCompleteDrawing.js)
- <https://archive.org/details/key-cad-complete-1>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html) (`kcf-kc`)
