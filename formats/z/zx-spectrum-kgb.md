---
id: zx-spectrum-kgb
name: "ZX Spectrum snapshot of KGB (ZX)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["zx"]
mime_types: []
platforms: ["Amiga", "ZX Spectrum"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: the [manual of SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/Docs/SPConv) of May 1995 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# ZX Spectrum snapshot of KGB (ZX)

The memory of a ZX Spectrum, saved by the emulator KGB on the Amiga. The [screen](../s/scr-zx-spectrum.md) is in it.

## How to recognise it

No signature. A file has 49,486 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/c/spconv) (C, public domain) | reads and writes, to convert to other snapshots |

## Documentation

- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv): the layout
- [Manual of SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/Docs/SPConv)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the picture inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md): the most common snapshot

## Technical specification

| Bytes | Content |
|---|---|
| 0 to 131 | the end of the ROM |
| 132 to 49283 | the memory of 48K; the screen is its first 6912 bytes |
| 49284 to 49485 | the state of the processor; the colour of the border is not saved |

## Open questions and notes

None recorded yet.

## Sources

- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv)
- [Manual of SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/Docs/SPConv)
