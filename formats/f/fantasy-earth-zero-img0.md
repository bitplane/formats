---
id: fantasy-earth-zero-img0
name: "IMG0 texture package (Fantasy Earth Zero)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "developer", "samples", "original software"]
---

# IMG0 texture package (Fantasy Earth Zero)

A file with several complete pictures from the online game Fantasy Earth Zero.

## How to recognise it

Begins with the text `IMG0`. The files of Lone Survivor begin in the same way, but have zero at offset 8. Here the number of pictures stands there.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_FantasyEarthZero_tex.py) (Windows) | shows and converts the pictures with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_FantasyEarthZero_tex.py): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IMG0 texture (Lone Survivor)](../l/lone-survivor-img0.md): another format with this signature

## Technical specification

Numbers have 4 bytes, low byte first. The header is `IMG0`, the size of the file, the number of pictures and zero. For each picture follow:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of the picture file |
| 0x04 | 4 | its kind, as the text of an ending such as `dds` |
| 0x08 | 8 | not known |
| 0x10 | 32 | name |
| 0x30 | | the complete picture file. The next entry comes right after it |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_FantasyEarthZero_tex.py)
