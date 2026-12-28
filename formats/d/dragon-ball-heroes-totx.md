---
id: dragon-ball-heroes-totx
name: "TOTX texture (Dragon Ball Heroes)"
also_known_as: ["TTX"]
kinds: ["texture"]
extensions: ["ttx"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Bandai Namco Games"]
first_released: "<=2013"
date_basis: "sourced limit: the first of the games came out in February 2013, [Wikipedia](https://en.wikipedia.org/wiki/Dragon_Ball_Heroes)"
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

# TOTX texture (Dragon Ball Heroes)

A wrapper for the textures of the Dragon Ball Heroes games on the Nintendo 3DS. It adds the size of the picture to a normal CTPK file. The files are inside `FileArc.bin`.

## How to recognise it

Begins with the text `TOTX`. At offset 0x80 comes the text `CTPK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Totx.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Totx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Totx.cs): the only reader found

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the games. It has only a [patch](https://archive.org/details/2018-7-17-dbh-umx-translation) by fans that puts Ultimate Mission X into English. The maker's site refuses automated readers.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the file inside
- [MTEX texture (Tales of the Abyss 3D)](../t/tales-of-the-abyss-mtex.md): another texture by the same publisher

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `TOTX` |
| 0x04 | 8 | zero |
| 0x0C | 2 | width, low byte first |
| 0x0E | 2 | height |
| 0x80 | | a complete CTPK file up to the end |

The size in this header is the one to show. The texture in the CTPK is larger where needed, as its sides are filled up to a multiple of 8.

## Open questions and notes

None recorded yet.

## Sources

- Date: the first of the games came out in February 2013, [Wikipedia](https://en.wikipedia.org/wiki/Dragon_Ball_Heroes)
- [Kuriimu2, `Totx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Totx.cs)
