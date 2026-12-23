---
id: homebrew-gateworld-picture
name: "HomeBrew / Gateworld picture"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hpi"]
mime_types: []
platforms: ["DOS"]
developers: ["HomeBrew Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# HomeBrew / Gateworld picture

A full screen from the DOS game GateWorld, with 320×200 pixels and 256 colours. The game is by HomeBrew Software.

## How to recognise it

Begins with `HomeBrew Picture File` and the byte `1A`.

## Versions and variants

The first version of the game keeps its pictures packed, inside an archive. The CD version, G.O.R.G., has them as separate files, not packed.

## What opens it

No open reader was found.

## Documentation

- [ModdingWiki: HomeBrew Picture File Format](https://moddingwiki.shikadi.net/wiki/HomeBrew_Picture_File_Format), with the whole layout

## Samples

None found yet.

## Original software

- [GateWorld: The Home Planet](https://archive.org/details/gateworld-the-home-planet) (1993), DOS game, archive.org; only reads the format
- G.O.R.G., a later version of the game on CD by Microforum

## Related formats

- [HomeBrew / Gateworld icon](../h/homebrew-gateworld-icon.md): the tiles of the levels
- [HomeBrew / Gateworld sprite](../h/homebrew-gateworld-sprite.md)
- [HomeBrew / Gateworld palette](../h/homebrew-gateworld-palette.md)

## Technical specification

From ModdingWiki. The low byte comes first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 22 | `HomeBrew Picture File` and `1A` |
| 32 | 2 | 320, meaning not known |
| 34 | 2 | 19, meaning not known |
| 36 | 2 | width, always 320 |
| 38 | 2 | height, always 200 |
| 40 | 4 | size after unpacking |
| 44 | 2 | 1 if packed |
| 46 | 4 | size of the packed pixels |
| 64 | 768 | 256 colours as red, green and blue, from 0 to 63 |
| 832 | | pixels |

To unpack, read a byte. If it is 128 or more, repeat the next byte (byte − 128) times. If not, copy that many bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org: GateWorld](https://archive.org/details/gateworld-the-home-planet)
- <https://moddingwiki.shikadi.net/wiki/HomeBrew_Picture_File_Format>
- <https://moddingwiki.shikadi.net/wiki/Gateworld>
