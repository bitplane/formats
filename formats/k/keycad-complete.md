---
id: keycad-complete
name: "KeyCAD Complete"
also_known_as: []
kinds: ["vector"]
extensions: ["kcf"]
mime_types: []
platforms: ["Windows"]
developers: ["SoftKey"]
first_released: "1994"
date_basis: "sourced; version 1.0 for Windows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["keyCADCompleteDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering", "documentation"]
---

# KeyCAD Complete

The drawing file of KeyCAD Complete for Windows, a computer-aided design program sold by SoftKey in 1994.

## How to recognise it

Files begin with `0F` and the text `KeyCad Drawing`, then `1A`. The first byte is the length of the text.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KeyCAD Complete 1.0 | 1994 | The only version found | [archive.org](https://archive.org/details/key-cad-complete-1) |

Other KeyCAD programs use other formats: KeyCAD 1 (`.key`) and KeyCAD Deluxe for Windows 3 (`.kcw`, an OLE file), according to [TrID](https://mark0.net/soft-trid-deflist.html).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: keyCADCompleteDrawing](https://sembiance.com/fileFormatSamples/image/keyCADCompleteDrawing/)
- 20 on DiscMaster

## Original software

- [KeyCAD Complete for Windows 1.0](https://archive.org/details/key-cad-complete-1), SoftKey, 1994, one floppy disk. It writes the format.

## Related formats

- [KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD): the wiki's page on the wider family
- [KeyCAD drawing](../k/keycad-drawing.md): the first versions
- [KeyCAD Deluxe](../k/keycad-deluxe.md): version 3

## Technical specification

Not written yet.

## Open questions and notes

- No open reader was found.

## Sources

- Date: <https://archive.org/details/key-cad-complete-1>
- [dexvert: `src/format/image/keyCADCompleteDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/keyCADCompleteDrawing.js)
- <https://archive.org/details/key-cad-complete-1>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html) (`kcf-kc`)
