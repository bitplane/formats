---
id: nintendo-ds-ncgr-nclr-nscr
name: "Nintendo DS NCGR / NCLR / NSCR"
also_known_as: ["Nitro Character Graphics", "Nitro Color Palette", "Nitro Screen"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ncgr", "nclr", "nscr"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: "2004"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Nintendo DS NCGR / NCLR / NSCR

Three files that together make a picture in a Nintendo DS game. `NCGR` has the tiles, `NCLR` has the colours, and `NSCR` says which tile goes where on the screen. They belong to Nintendo's development system for the DS, called Nitro.

## How to recognise it

The letters of the name are written backwards:

| Extension | Signature |
|---|---|
| `.ncgr` | `RGCN` |
| `.nclr` | `RLCN` |
| `.nscr` | `RCSN` |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | shows all three. For a picture it looks for the matching files with the same name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nintendo Nitro Binary](https://ds-pokemon-hacking.github.io/docs/universal/resources/nitro/), DS Pokémon Hacking: the header that all these files share

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NES CHR](../n/nes-chr.md): tiles for an older Nintendo console

## Technical specification

All files begin with a header of 16 bytes: the signature, a mark for the byte order, the version, the length of the file, the length of the header (16) and the number of blocks. Each block has a name, its length and its data.

Tiles are 8×8 pixels with 4 or 8 bits each. Colours have 5 bits each for red, green and blue.

## Open questions and notes

- Three formats share this page. The date is the year in which the console came out.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_DS>
- [wuimg: `nds.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/nds.c)
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
- <https://ds-pokemon-hacking.github.io/docs/universal/resources/nitro/>
