---
id: pokemon-super-mystery-dungeon-cte
name: "CTE texture (Pokémon Super Mystery Dungeon)"
also_known_as: []
kinds: ["texture"]
extensions: ["img"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Spike Chunsoft"]
first_released: "<=2015"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CTE texture (Pokémon Super Mystery Dungeon)

One of the picture files of Pokémon Super Mystery Dungeon on the Nintendo 3DS. The reader knows only pictures in grey with alpha.

## How to recognise it

Begins with a zero byte and the text `cte`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Cte.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Cte.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Cte.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Pokémon Super Mystery Dungeon](https://archive.org/details/pokemon-super-mystery-dungeon-usa-decrypted) (Nintendo 3DS): the American version. Changed copy: decrypted, by its title; no unchanged copy was found

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): Nintendo's own texture file for the console

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | zero and `cte` |
| 0x04 | format: 8 |
| 0x08 | width |
| 0x0C | height |
| 0x10 | format again |
| 0x14 | zero |
| 0x18 | where the pixels begin. The reader writes 0x80 |

Format 8 has one byte for a pixel: 4 bits of grey in the high half and 4 bits of alpha in the low half. The pixels are in tiles of 8 × 8, and the bottom row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Pokémon Super Mystery Dungeon](https://en.wikipedia.org/wiki/Pok%C3%A9mon_Super_Mystery_Dungeon): the game came out in 2015
- [Kuriimu2, `Cte.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Cte.cs)
