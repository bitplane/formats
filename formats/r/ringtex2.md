---
id: ringtex2
name: "ringtex2 texture (Croixleur, Harugeki)"
also_known_as: ["RIN"]
kinds: ["texture"]
extensions: ["rin"]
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

# ringtex2 texture (Croixleur, Harugeki)

A plain texture from the Japanese PC games Croixleur and Harugeki: a header of 64 bytes and pixels of 32 bits. In Harugeki the textures are mostly inside archives and models.

## How to recognise it

Begins with the text `ringtex2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OmegaStudio](https://github.com/Team-BrewSearch/OmegaStudio) (Windows) | shows, exports and replaces the textures of Harugeki |
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py) (Windows) | shows and converts the texture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OmegaStudio, page on ringtex2](https://github.com/Team-BrewSearch/OmegaStudio/blob/974c03d5de5bdd23663e4eebf25e98a43b703e97/wiki/Harutou/texture/ringtex2.html) and its reader [`RingTexture.cs`](https://github.com/Team-BrewSearch/OmegaStudio/blob/974c03d5de5bdd23663e4eebf25e98a43b703e97/src/Formats/Harugeki/RingTexture.cs)
- [Noesis plugin for Croixleur](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py): a second reader that agrees

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `ringtex2`, filled with zeros |
| 0x10 | 16 | name |
| 0x20 | 12 | not known |
| 0x2C | 4 | width |
| 0x30 | 4 | height |
| 0x34 | 12 | not known |
| 0x40 | | pixels |

A pixel has 4 bytes: red, green, blue, alpha. The top row comes first, and rows aren't filled up.

## Open questions and notes

- The Noesis plugin splits the start in another way: 8 bytes of signature, a number of 4 bytes and a name of 32 bytes. The width is in the same place.

## Sources

- Date: no source
- [OmegaStudio, page on ringtex2](https://github.com/Team-BrewSearch/OmegaStudio/blob/974c03d5de5bdd23663e4eebf25e98a43b703e97/wiki/Harutou/texture/ringtex2.html)
- [`RingTexture.cs`](https://github.com/Team-BrewSearch/OmegaStudio/blob/974c03d5de5bdd23663e4eebf25e98a43b703e97/src/Formats/Harugeki/RingTexture.cs)
- [Noesis plugin for Croixleur](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_croixleur_rin.py)
