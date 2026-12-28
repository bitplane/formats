---
id: fantasy-earth-zero-img0
name: "IMG0 texture package (Fantasy Earth Zero)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Puraguru", "Multiterm", "SoftGear"]
first_released: "<=2012"
date_basis: "sourced limit: the date of the thread at XeNTaX"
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

- [Fantasy Earth Zero.7z](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/5076_Fantasy%20Earth%20Zero.7z), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Fantasy%20Earth%20Zero_8312.md) about the models and textures. The thread does not say what is in it. It was not opened for this page.

## Original software

- [Fantasy Earth Zero](https://archive.org/details/dat_0bea267c) (Windows, the installed Japanese game, 2022)
- [Another copy](https://archive.org/details/fantasy-earth-zero_202607)

None of them was opened for this page.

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

- Date: [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Fantasy%20Earth%20Zero_8312.md), 17 February 2012
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_FantasyEarthZero_tex.py)
- Maker: <https://en.wikipedia.org/wiki/Fantasy_Earth_Zero>
