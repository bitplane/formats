---
id: zx-spectrum-prg
name: "ZX Spectrum snapshot of SpecEm (PRG)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["prg"]
mime_types: []
platforms: ["DOS", "ZX Spectrum"]
developers: ["Kevin J. Phair"]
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

# ZX Spectrum snapshot of SpecEm (PRG)

The memory of a ZX Spectrum, saved by the DOS emulator SpecEm. The [screen](../s/scr-zx-spectrum.md) is in it.

## How to recognise it

A file has 49,408 bytes. It begins with a name of 10 bytes, a zero byte and the bytes `61 35 03`. The ending `.prg` has many other uses.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SPConv](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/c/spconv) (C, public domain) | reads and writes, to convert to other snapshots |

## Documentation

- [The Sinclair FAQ: emulator file formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv): the header, field by field

## Samples

None recorded yet.

## Original software

- [The Sinclair FAQ: emulators for DOS](https://oldwww.nvg.ntnu.no/sinclair/faq/emu_dos.html) describes SpecEm. The place it links to was not checked.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md): the picture inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md): the most common snapshot

## Technical specification

A header of 256 bytes with the state of the processor, then the 49,152 bytes of memory. The screen is their first 6912 bytes.

## Open questions and notes

None recorded yet.

## Sources

- [spconv.h](https://github.com/tjmoore/SPConv-riscos/blob/a0129969ac528a3750ffbb352fc7b8f3b6398146/CliSource/h/spconv)
- [The Sinclair FAQ](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
