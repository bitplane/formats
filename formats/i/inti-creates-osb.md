---
id: inti-creates-osb
name: "OSB texture (Inti Creates)"
also_known_as: ["OSBCTR"]
kinds: ["texture"]
extensions: ["osb", "osbctr"]
mime_types: []
platforms: ["Nintendo 3DS", "Windows"]
developers: ["Inti Creates"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# OSB texture (Inti Creates)

The textures of games by Inti Creates. The file is packed with zlib and then scrambled. The ending `.osbctr` is for the Nintendo 3DS and `.osb` for the PC.

## How to recognise it

There is no signature, as the whole file is scrambled. Only the ending helps.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Images/Osb.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Osb.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Images/Osb.cs) and [`OsbSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Images/OsbSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Azure Striker Gunvolt](https://store.steampowered.com/app/388800/) on Steam, for Windows; a game by Inti Creates, sold there

It was not opened for this page, and it wasn't checked that it has this format.

## Related formats

None known.

## Technical specification

The scrambling works with a number of 64 bits that starts from a fixed word. Each byte is combined by XOR with the lowest byte of this number, after the number has been shifted right by the position in the file modulo 32. Then the scrambled byte is added to the number, and the sum is multiplied by 141. The word and the code are in [the reader](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Cryptography/IntiCreatesCipherStream.cs).

After that come 4 bytes and a zlib stream. Unpacked, the file begins with this table. Numbers have 4 bytes, low byte first:

| Offset | Meaning |
|---|---|
| 0x00 | where a region that isn't known begins. It goes up to the pixels |
| 0x04 | size of the pixels |
| 0x08 | format |
| 0x0C | width |
| 0x10 | height |
| 0x14 | where the pixels begin |
| 0x18 | size of a last region |
| 0x1C | where the last region begins |
| 0x20 | not known, 3 numbers |

Format 0 is 32 bits (blue, green, red, alpha), 4 is 16 bits with 4 for each part. On the 3DS the pixels are in tiles of 8 × 8 and the bottom row comes first. On the PC they are row by row.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Kuriimu2, `Osb.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Images/Osb.cs)
- [`OsbSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/IntiCreates/plugin_inti_creates/Images/OsbSupport.cs)
