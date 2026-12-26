---
id: sonic-rush-bac
name: "Sonic Rush sprite (BAC)"
also_known_as: ["BAC"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["bac"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Dimps", "Sonic Team"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Sonic_Rush)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Sonic Rush sprite (BAC)

Moving figures and other sprites of the games Sonic Rush and Sonic Rush Adventure for the Nintendo DS.

## How to recognise it

The first three bytes are `BAC`, followed by a zero byte or by the byte 0x0A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [sonic-rush-tools](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bac.py) (Python 2) | turns the frames of Sonic Rush into PNG files and puts changed ones back |
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SONICRUSHADV/SONICRUSHADV/BAC.cs) (Windows, C#) | shows the palette and the tiles for Sonic Rush Adventure. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- sonic-rush-tools: [`bac.py`](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bac.py)
- Tinke: [`BAC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SONICRUSHADV/SONICRUSHADV/BAC.cs)
- Sonic Retro has a page about the format. It wasn't opened for this page, because the site refuses automatic readers.

## Samples

None recorded yet.

## Original software

- Sonic Rush, Sonic Rush Adventure

## Related formats

- [Sonic Rush background (BBG)](../s/sonic-rush-bbg.md): the backgrounds
- [Nintendo DS cells and cell animations (NCER, NANR)](../n/nintendo-ds-ncer-nanr.md): the usual sprites of the console

## Technical specification

Numbers have the low byte first and are 4 bytes long if nothing else is said.

**Head.** After the mark come six offsets:

| Offset | Block |
|---|---|
| 4 | list of animations |
| 8 | steps of the animations |
| 12 | how the parts go together |
| 16 | palettes |
| 20 | tiles |
| 24 | general information |

Each block starts with its own length.

**General information**: length (4), number of animations (2), length of an entry (2), 20 unknown bytes, then 20 bytes for each animation.

**List of animations**: length, then for each one its offset in the next block and an unknown number.

**Steps**: small records. Each has a number for its kind (2 bytes), its length with these 4 bytes (2) and data:

| Kind | Data |
|---|---|
| 1 | offset in the block that puts parts together |
| 2 | for each part: offset in the tile block, number of tiles |
| 3 | offset in the palette block, an unknown number |
| 4 | end |

More records of kind 2 can follow. Other kinds are skipped.

**How the parts go together**: number of parts, then left, top, right, bottom and the x and y of the fixed point (2 bytes each, with sign). Each part has 8 bytes: the console's own three numbers for a sprite, and 2 more bytes. Of these numbers the reader uses y (the low 8 bits of the first), x (the low 9 bits of the second) and the size.

**Palettes and tiles**: each piece starts with 4 bytes. The lowest byte says how it is packed: 0 not at all, 0x10 with the LZ77 method of the console. The other 3 bytes are the unpacked length. Tiles have 8×8 pixels with 4 bits each.

## Open questions and notes

- sonic-rush-tools calls the animations frames, as it only shows the first picture of each.
- In Sonic Rush Adventure Tinke takes 8 bits for each pixel if the palette has 512 bytes or more. It doesn't unpack the tiles.
- Some files are kept in archives with the mark `BB`: number of files, then offset and size of each.
- Still to find: meaning of the unknown fields

## Sources

- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): Sonic Rush Adventure
- [Wikipedia: Sonic Rush](https://en.wikipedia.org/wiki/Sonic_Rush): makers and year
- [`bac.py`](https://github.com/NotKit/sonic-rush-tools/blob/879d5131f99129b72019ea5b6431d122e478e079/bac.py)
- [`BAC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SONICRUSHADV/SONICRUSHADV/BAC.cs)
