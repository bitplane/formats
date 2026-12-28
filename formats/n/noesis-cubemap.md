---
id: noesis-cubemap
name: "Noesis cube map"
also_known_as: []
kinds: ["texture"]
extensions: ["noecube"]
mime_types: []
platforms: ["Windows"]
developers: ["Rich Whitehouse"]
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

# Noesis cube map

A small text file in XML that joins six pictures to a cube map for the model viewer Noesis.

## How to recognise it

A text file with the element `noesis_cubemap`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_noecube.py) (Windows) | shows the cube with a plugin that comes with the program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_noecube.py): the reader
- [`sky.noecube`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/data/sky.noecube): the example beside it (not opened)

## Samples

None recorded yet.

## Original software

- [Noesis](https://www.richwhitehouse.com/index.php?content=inc_projects.php&showproject=91) by Rich Whitehouse, for Windows, version 4.474

## Related formats

None known.

## Technical specification

The element `noesis_cubemap` can have a `name`. It holds up to six elements `image`:

- `name`: the file of the picture, in the same folder. Any kind Noesis can load
- `ori`: the side: `posx`, `negx`, `posy`, `negy`, `posz` or `negz`

The first picture sets the size, and the others are scaled to it. A side that is missing is white.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/fmt_noecube.py)
- [`sky.noecube`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/Rich/data/sky.noecube)
- Developer: [Noesis, page of its author](https://www.richwhitehouse.com/index.php?content=inc_projects.php&showproject=91)
