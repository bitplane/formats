---
id: tenchu-k2tx
name: "Tenchu texture (K2Tx)"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2003"
date_basis: "sourced limit: the year of the first of the games"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "developer", "samples", "original software", "software that opens it", "specification"]
---

# Tenchu texture (K2Tx)

Textures of the PlayStation 2 games Tenchu: Wrath of Heaven and Tenchu: Fatal Shadows. In the game's files they are packed.

## How to recognise it

After unpacking, the first four letters are `K2Tx`.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [Reverse Engineering Wiki: Tenchu K2Tx Image](https://rewiki.miraheze.org/wiki/Tenchu_K2Tx_Image)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `K2Tx` |
| 0x04 | 4 | place of the pixels |
| 0x08 | 4 | place of the palette |
| 0x0C | 4 | size of the file |
| 0x10 | 2 | width |
| 0x12 | 2 | height |

The whole file is packed with a form of LZSS that the wiki doesn't describe.

## Open questions and notes

- The rest of the head isn't known, and neither is the number of bits for a pixel. The wiki says only that the pixels may be in the mixed order of the PlayStation 2.
- The wiki names two programs, "Tenchu Decompressor" and "tenchutool". Neither was found.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tenchu:_Wrath_of_Heaven>
- [Reverse Engineering Wiki: Tenchu K2Tx Image](https://rewiki.miraheze.org/wiki/Tenchu_K2Tx_Image)
