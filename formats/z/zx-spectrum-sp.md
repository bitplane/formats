---
id: zx-spectrum-sp
name: "ZX Spectrum snapshot (SP)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sp"]
mime_types: []
platforms: ["DOS", "ZX Spectrum"]
developers: ["Pedro Gimeno"]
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
needs: ["date", "samples"]
---

# ZX Spectrum snapshot (SP)

The memory of a ZX Spectrum, saved by the DOS emulator Spectrum, called VGASpec in its earlier versions. The [screen](../s/scr-zx-spectrum.md) is in it.

## How to recognise it

Newer files begin with the letters `SP`. Older ones, of VGASpec, have no signature and 49,184 bytes.

## Versions and variants

| Kind | Length |
|---|---|
| new, 48K | 49,190 bytes |
| old | 49,184 bytes, without the first 6 bytes of the new header |

## What opens it

| Program | What it does |
|---|---|
| [SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/c/spconv) (C, public domain) | reads and writes, to convert to other snapshots |

## Documentation

- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv): both headers, field by field

## Samples

None recorded yet.

## Original software

- [The Sinclair FAQ: emulators for DOS](https://oldwww.nvg.ntnu.no/sinclair/faq/emu_dos.html) describes Spectrum 0.99. The place it links to was not checked.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the picture inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md): the most common snapshot

## Technical specification

Numbers little-endian.

| Bytes | Content |
|---|---|
| 0 to 1 | `SP` |
| 2 to 3 | length of the memory |
| 4 to 5 | address where it starts |
| 6 to 37 | the state of the processor; the colour of the border is at 0x22 |
| from 38 | the memory; a full copy of 48K starts with the screen |

## Open questions and notes

None recorded yet.

## Sources

- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv)
- [The Sinclair FAQ](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
