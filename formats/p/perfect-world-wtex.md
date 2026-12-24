---
id: perfect-world-wtex
name: "WTEX texture (Perfect World)"
also_known_as: []
kinds: ["texture"]
extensions: ["wtex"]
mime_types: []
platforms: ["Windows"]
developers: ["Perfect World"]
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
needs: ["date", "samples", "original software"]
---

# WTEX texture (Perfect World)

A wrapper round a DDS or a Crunch texture in games by Perfect World.

## How to recognise it

At offset 33 comes the text `TX5`, probably the end of `DXT5`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_perfectworld_wtex.py) (Windows) | shows and converts the texture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_perfectworld_wtex.py): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md) and [CRN (crunch)](../c/crn-crunch.md): the two files that can be inside

## Technical specification

The file begins with a number of 4 bytes, low byte first: the place where the texture begins. If the text `DDS ` stands there, the rest of the file is a DDS texture. If not, it is a Crunch texture (`.crn`). The meaning of the other bytes of the header isn't known. It has at least 40 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_perfectworld_wtex.py)
