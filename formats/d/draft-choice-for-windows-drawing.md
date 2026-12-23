---
id: draft-choice-for-windows-drawing
name: "Draft Choice for Windows drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dcw"]
mime_types: []
platforms: ["Windows"]
developers: ["Trius"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["draftChoiceForWindowsDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Draft Choice for Windows drawing

The drawing file of Draft Choice for Windows, a CAD program by Trius.

## How to recognise it

Extension `.dcw`. Files begin with the byte `0E` and the text `DCWIN Drawing`, then `1A` (TrID, from 2 files).

## Versions and variants

Only version 2.0k of the program (1997) was found.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Draft Choice for Windows 2.0k](https://archive.org/details/draft-choice-for-windows-version-2.0k) (1997), archive.org; 16-bit Windows; writes the format

## Related formats

- [DraftChoice](../d/draftchoice.md): the DOS program's format. **Some `.dcw` files are in that format**, with a Windows font in the settings. They start with `00 00`, not with `0E`

## Technical specification

Not written yet.

## Open questions and notes

The start is built like that of a DOS drawing by program 2.15: a length byte, a name and `1A`. After its name, the DOS file goes on in the layout of the older ones. Whether this format does the same is not known, as no file was looked at.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Draft Choice for Windows drawing)
- <https://archive.org/details/draft-choice-for-windows-version-2.0k>
