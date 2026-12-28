---
id: kosinski-compressed-art
name: "Kosinski compressed art (Mega Drive)"
also_known_as: ["Kosinski compression"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kos"]
mime_types: []
platforms: ["Sega Mega Drive"]
developers: ["Sega"]
first_released: "<=1992"
date_basis: "sourced limit: the prototype of Sonic the Hedgehog 2, 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Kosinski compressed art (Mega Drive)

A packing that Sega's own games for the Mega Drive console often use. It can pack any data; people who take games apart keep packed tiles and other art in files named `.kos`.

## How to recognise it

There is no signature. mdcomp ends its files with the bytes `00 F0 00`.

## Versions and variants

| Variant | Difference |
|---|---|
| Kosinski | one packed stream |
| Moduled Kosinski | a 2-byte size, then one stream for every 4096 bytes of the result |
| Kosinski+ | made later by people who change Sonic games, for faster unpacking; not the same layout |

## What opens it

| Program | What it does |
|---|---|
| [mdcomp](https://github.com/flamewing/mdcomp) | packs and unpacks this and other packings of the same console |
| [ClownLZSS](https://github.com/Clownacy/clownlzss) | packs and unpacks this and other packings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [kosinski.cc](https://github.com/flamewing/mdcomp/blob/72c6df405a75d322c5b3722da46c3abb864d3793/src/lib/kosinski.cc) of mdcomp, reader and writer
- [kosinski.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/decompressors/kosinski.h), [common.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/decompressors/common.h) and [bitfield.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/bitfield.h) of ClownLZSS, a second reader

## Samples

- [sonicretro/s2disasm, folder `art/kosinski`](https://github.com/sonicretro/s2disasm/tree/3195c1bca23bfd39e9772182f1c8277bbf077ef3/art/kosinski): the packed art of Sonic the Hedgehog 2, for example [ARZ.kos](https://github.com/sonicretro/s2disasm/blob/3195c1bca23bfd39e9772182f1c8277bbf077ef3/art/kosinski/ARZ.kos) (18,448 bytes) and [SpecStag.kos](https://github.com/sonicretro/s2disasm/blob/3195c1bca23bfd39e9772182f1c8277bbf077ef3/art/kosinski/SpecStag.kos) (816 bytes)

## Original software

The tool that packed the data was not found. Games that hold such data are Sega's Sonic games:

- [Sonic the Hedgehog 2, prototype](https://archive.org/details/sonic-the-hedgehog-2-simon-wai-prototype_202301), Mega Drive, 1992
- [Sonic the Hedgehog 2, prototype](https://archive.org/details/Sonic_The_Hedgehog_2_Prototype_h3C), Mega Drive

None of them was opened for this page.

## Related formats

- [Mega Drive tile](../m/mega-drive-tile.md): the usual form of the art after unpacking
- [Nemesis compressed tiles (Mega Drive)](../n/nemesis-compressed-tiles.md): the other packing used for tiles on this console

## Technical specification

The result has no size or colours of its own: how to draw it must be known from elsewhere.

**Bits.** Control bits come in fields of 2 bytes, little-endian, and are taken from the lowest bit up. The stream starts with the first field. As soon as the last bit of a field is used, the next field is read, before any data bytes that belong to the same step.

| Bits | Meaning |
|---|---|
| 1 | copy one byte from the stream |
| 0 0 a b | short copy: 2 x a + b + 2 bytes (2 to 5); one byte *d* gives the distance, 256 - *d* |
| 0 1 | long copy, see below |

**Long copy.** Two bytes follow, *low* and *high*. The distance back is 8192 - (*high* AND F8 hex) x 32 - *low*. The low three bits of *high* are the count:

| Low three bits | Meaning |
|---|---|
| 1 to 7 | copy this number plus 2 bytes (3 to 9) |
| 0 | a third byte follows: 0 ends the stream, 1 does nothing, any other value *n* copies *n* + 1 bytes |

A copy may overlap its own result, so a distance of 1 repeats one byte.

**Moduled files.** The first 2 bytes, big-endian, are the size of the whole result. After them follows one complete stream for each 4096 bytes of the result. Before the next stream starts, the data are filled up so that the length since the 2-byte size is a multiple of 16. Copies don't reach back into an earlier module.

## Open questions and notes

- Sega's name for the packing is not known; "Kosinski" is the name that the tools use.

## Sources

- Date, maker: [prototype of Sonic the Hedgehog 2](https://archive.org/details/sonic-the-hedgehog-2-simon-wai-prototype_202301) at archive.org
- [kosinski.cc](https://github.com/flamewing/mdcomp/blob/72c6df405a75d322c5b3722da46c3abb864d3793/src/lib/kosinski.cc)
- [kosinski.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/decompressors/kosinski.h)
- [common.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/decompressors/common.h)
- [bitfield.h](https://github.com/Clownacy/clownlzss/blob/50b7e64b409851feb3ad02cb7e087e689e649b9d/bitfield.h)
