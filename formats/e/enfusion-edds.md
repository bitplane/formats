---
id: enfusion-edds
name: "Enfusion DDS texture"
also_known_as: ["EDDS"]
kinds: ["texture"]
extensions: ["edds"]
mime_types: []
platforms: ["Windows"]
developers: ["Bohemia Interactive"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "specification"]
---

# Enfusion DDS texture

Texture of the Enfusion engine by Bohemia Interactive, used in DayZ and Arma Reforger. It is a DirectDraw Surface with each picture size kept as a block that may be packed with LZ4.

## How to recognise it

It starts like a DDS file, with `DDS `. The table after the header tells the two apart: each entry starts with `COPY` or `LZ4 `. The extension is `.edds`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [edds](https://github.com/WoozyMasta/edds/tree/86cfc8ae6c15bb735285964795befb193aef504a) | free library in Go; reads and writes the files |
| [EDDS Viewer](https://github.com/jaloji/edds-viewer) | shows the textures in Windows Explorer and in XnView MP |
| [edds2png](https://github.com/wrdg/edds2png/tree/dad8ab6c13c00ba4bd9a8110dce3ee8988bc59fa) | changes them to PNG |

## Documentation

- [edds: README](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/README.md): the kinds of pixels and the older form without a table
- [edds: doc.go](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/doc.go): the order of the parts
- [edds: block.go](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/block.go): the table and the blocks

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the format it comes from
- [DDSx (Dagor Engine)](../d/dagor-ddsx.md): another packed form of DDS

## Technical specification

From the source of edds. Numbers have the low byte first.

1. The header of a DDS file, with the extra header for `DX10` if there is one.
2. A table with 8 bytes for every picture size, from the smallest to the largest: four letters, `COPY` for plain data or `LZ4 ` for packed data, and the size of the block as a 32-bit number.
3. The blocks in the same order. A packed block starts with its size after unpacking, as a 32-bit number. A stream of LZ4 pieces follows, which can refer to the last 64 KB.

Older files have no table and only one picture size.

## Open questions and notes

- Still to find out: the form of the packed blocks in full

## Sources

- Date: no source
- [edds: README](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/README.md)
- [edds: doc.go](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/doc.go)
- [edds: block.go](https://github.com/WoozyMasta/edds/blob/86cfc8ae6c15bb735285964795befb193aef504a/block.go)
