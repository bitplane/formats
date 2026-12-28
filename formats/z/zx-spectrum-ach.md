---
id: zx-spectrum-ach
name: "ZX Spectrum snapshot (ACH)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ach", "archimedes"]
mime_types: []
platforms: ["Acorn Archimedes", "ZX Spectrum"]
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

# ZX Spectrum snapshot (ACH)

The memory of a ZX Spectrum, saved by the emulator Speculator, also called !Speccy, on the Acorn Archimedes. It is not a picture itself, but the [screen](../s/scr-zx-spectrum.md) is in it.

## How to recognise it

No signature. A file has 65,792 bytes. The usual ending was `.archimedes`; `.ach` is the short form of the converter SPConv.

Name other tools give it: "Archimedes" (Konvertor).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/c/spconv) (C, public domain) | reads and writes, to convert to other snapshots |
| Konvertor | named in its [format list](https://www.logipole.com/formats-g-en.htm), read only |

## Documentation

- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html), which names the program
- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv): the header, field by field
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
| 0 to 255 | the state of the processor; the colour of the border is at 0x9C |
| 256 to 16639 | the ROM |
| 16640 to 65791 | the memory of 48K; the screen is its first 6912 bytes |

## Open questions and notes

None recorded yet.

## Sources

- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv)
- [The Sinclair FAQ](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
- [Manual of SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/Docs/SPConv)
