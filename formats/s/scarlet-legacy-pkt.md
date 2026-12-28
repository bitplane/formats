---
id: scarlet-legacy-pkt
name: "Scarlet Legacy texture"
also_known_as: ["GRO"]
kinds: ["texture"]
extensions: ["pkt"]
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

# Scarlet Legacy texture

A packed texture of the online game Scarlet Legacy. Inside is a DDS file.

## How to recognise it

Begins with the text `GRO` if it is packed.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Noesis](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ScarletLegacy_pkt.py) (Windows) | shows and converts the texture with a plugin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ScarletLegacy_pkt.py): the only reader found

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched, titles and full text, without a result. The name scarletlegacy.com belonged to another site in 2008 and 2009, so no address of the maker is known.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the file inside

## Technical specification

Numbers have 4 bytes, low byte first. At 0x40 stands the size of the packed data, and a zlib stream follows. The last 4 bytes of the file are the size after unpacking.

The unpacked data has 4 bytes that aren't known, and then a complete DDS file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Noesis plugin](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_ScarletLegacy_pkt.py)
