---
id: travia-2-bmx
name: "BMX picture (Travia 2)"
also_known_as: []
kinds: ["texture"]
extensions: ["bmx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2012"
date_basis: "sourced limit: a forum thread of January 2012 with files of the game"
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

# BMX picture (Travia 2)

A wrapper round a JPEG or a Targa picture in the online game Travia 2.

## How to recognise it

Begins with the text `BMX` and a byte from 0 to 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_Travia2_bmx.py) (Windows) | shows and converts the picture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_Travia2_bmx.py): the only reader found

## Samples

None recorded yet.

## Original software

Not found. The game was looked for by name in the titles of archive.org. A forum thread of 2012 names the maker's site, `www.travia2.co.kr`, and the program `Travia2_KOR_Live_20110801.exe` there. The web archive gave no answer for that site when it was asked for this page.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 3 | `BMX` |
| 0x03 | 1 | kind: 0 is JPEG, 1 and 2 are Targa |
| 0x04 | 143 | not known |
| 0x93 | 4 | not known |
| 0x97 | 4 | size of the picture, low byte first |
| 0x9B | | the complete picture file |

## Open questions and notes

None recorded yet.

## Sources

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_Travia2_bmx.py)
- Date: [forum thread on Travia 2](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/%5BRequest%5D%20Travia%202_8148.md)
