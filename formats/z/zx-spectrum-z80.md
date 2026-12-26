---
id: zx-spectrum-z80
name: "ZX Spectrum snapshot (Z80)"
also_known_as: [".z80 snapshot"]
kinds: ["document, catalogue or container"]
extensions: ["z80"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Gerton Lunter"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ZX Spectrum snapshot (Z80)

A copy of the memory of a ZX Spectrum, made by an emulator. It isn't a picture, but the [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md) of the moment is in it. This page tells how to get at it.

## How to recognise it

No signature. The two bytes at 6 are 0 in the newer versions, and the number at 30 is then 23, 54 or 55.

## Versions and variants

| Version | How to tell it | Content |
| --- | --- | --- |
| 1 | number at 6 not 0 | 48 KB of memory in one piece |
| 2 | number at 6 is 0, number at 30 is 23 | memory in blocks of 16 KB |
| 3 | number at 6 is 0, number at 30 is 54 or 55 | the same |

## What opens it

[libspectrum](https://github.com/speccytools/libspectrum), the library of the emulator Fuse, reads and writes it. It gives the whole memory, not a picture.

## Documentation

- comp.sys.sinclair FAQ, [Z80 File Format](https://worldofspectrum.org/faq/reference/z80format.htm)

## Samples

None recorded yet.

## Original software

- Z80, an emulator by Gerton Lunter

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md), the picture inside
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md) and [ZX Spectrum snapshot (SZX)](../z/zx-spectrum-szx.md), other snapshots

## Technical specification

Numbers have the low byte first. What a picture reader needs from the head:

| Offset | Size | Meaning |
| --- | --- | --- |
| 6 | 2 | program counter, 0 in version 2 and 3 |
| 12 | 1 | bits 1 to 3: colour of the border. Bit 5: memory is packed (version 1 only). If the byte is 255, take it as 1 |
| 30 | 2 | size of the second head, not counting these 2 bytes (version 2 and 3) |
| 34 | 1 | model of the computer |
| 35 | 1 | on a 128K model the last value for port 0x7FFD. Bit 3 tells which screen was shown |

**Version 1:** the memory from address 16384 on begins at 30, packed or not. After unpacking the screen is the first 6912 bytes.

**Version 2 and 3:** the blocks begin at 32 + the number at 30.

| Size | Meaning |
| --- | --- |
| 2 | size of the packed data, without these 3 bytes. 0xFFFF: 16384 bytes that aren't packed |
| 1 | number of the block |
| | the data |

The screen is the first 6912 bytes of **block 8**. On a 128K model, where block 8 is memory page 5, the second screen is at the start of page 7, block 10. There is no end mark: the blocks end with the file.

**Unpacking:** `ED ED n b` means n times the byte b. All other bytes are taken as they are, also a single `ED`. In version 1 the data ends with `00 ED ED 00`; the blocks of version 2 and 3 have no end mark.

A writer packs runs of 5 or more bytes, but of `ED` already 2. A byte straight after a single `ED` is never the start of a run.

## Open questions and notes

- That bit 3 of the port chooses the screen comes from general knowledge of the computer, not from the description.
- This rests on one description. No search for a reader was made.

## Sources

- Date: no source
- [Z80 File Format](https://worldofspectrum.org/faq/reference/z80format.htm)
